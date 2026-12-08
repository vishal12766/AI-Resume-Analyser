import ResumeModel from "../models/Resume.js";
import ResumeAnalysisModel from "../models/ResumeAnalysis.js";
import { matchJobsWithAI } from "../utils/aiAnalyzer.js";

const COUNTRY = process.env.ADZUNA_COUNTRY || "in";

// ===============================
// FETCH JOBS FROM ADZUNA
// ===============================

const fetchAdzunaJobs = async ({ query, location, page = 1 }) => {
  const appId = process.env.ADZUNA_APP_ID;
  const appKey = process.env.ADZUNA_APP_KEY;

  if (!appId || !appKey) {
    const error = new Error("Adzuna API keys are not configured");
    error.code = "NO_ADZUNA_KEYS";
    throw error;
  }

  const params = new URLSearchParams({
    app_id: appId,
    app_key: appKey,
    results_per_page: "20",
    "content-type": "application/json",
  });

  if (query) params.set("what", query);
  if (location) params.set("where", location);

  const url = `https://api.adzuna.com/v1/api/jobs/${COUNTRY}/search/${page}?${params.toString()}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Adzuna request failed with status ${response.status}`);
  }

  const data = await response.json();

  const results = Array.isArray(data.results) ? data.results : [];

  return results.map((job, index) => ({
    id: job.id || `${index}`,
    title: job.title || "",
    company: job.company?.display_name || "",
    location: job.location?.display_name || "",
    description: (job.description || "").replace(/\s+/g, " ").trim(),
    url: job.redirect_url || "",
    salaryMin: job.salary_min || null,
    salaryMax: job.salary_max || null,
    created: job.created || "",
  }));
};

// ===============================
// SEARCH JOBS
// ===============================

export const searchJobs = async (req, res) => {
  try {
    const query = req.query.query || req.query.q || "";
    const location = req.query.location || "";
    const page = Number(req.query.page) || 1;

    const jobs = await fetchAdzunaJobs({ query, location, page });

    return res.status(200).json({ jobs });
  } catch (error) {
    if (error.code === "NO_ADZUNA_KEYS") {
      return res.status(400).json({
        msg: "Job search is unavailable: Adzuna API keys are not configured.",
        error: error.message,
      });
    }

    console.log("Job search error:", error);

    return res.status(500).json({
      msg: "Failed to search jobs",
      error: error.message,
    });
  }
};

// ===============================
// MATCH JOBS WITH RESUME
// ===============================

export const matchJobs = async (req, res) => {
  try {
    const { query = "", location = "" } = req.body || {};

    const resume = await ResumeModel.findOne({
      userId: req.user.id,
    }).sort({ uploadedAt: -1 });

    if (!resume || !resume.extractedText) {
      return res.status(400).json({
        msg: "Please upload your resume first",
      });
    }

    const jobs = await fetchAdzunaJobs({ query, location });

    if (jobs.length === 0) {
      return res.status(200).json({ jobs: [] });
    }

    let matches = [];

    try {
      matches = await matchJobsWithAI(
        resume.extractedText,
        query || "the target role",
        jobs,
      );
    } catch (aiError) {
      // Matching is best-effort; still return the listings
      console.log("Job match AI error:", aiError.message);
    }

    const matchMap = new Map(matches.map((m) => [m.index, m]));

    const enriched = jobs.map((job, index) => {
      const match = matchMap.get(index);

      return {
        ...job,
        matchPercentage: match?.matchPercentage ?? null,
        matchReason: match?.reason || "",
        missingRequirements: match?.missingRequirements || [],
      };
    });

    enriched.sort(
      (a, b) => (b.matchPercentage ?? -1) - (a.matchPercentage ?? -1),
    );

    // Persist the match summary onto the latest analysis so the dashboard can read it
    const scored = enriched.filter(
      (job) => typeof job.matchPercentage === "number",
    );

    if (scored.length > 0) {
      try {
        const analysis = await ResumeAnalysisModel.findOne({
          userId: req.user.id,
        }).sort({ createdAt: -1 });

        if (analysis) {
          analysis.jobMatch = {
            averageMatch: Math.round(
              scored.reduce((sum, job) => sum + job.matchPercentage, 0) /
                scored.length,
            ),
            bestMatch: Math.max(
              ...scored.map((job) => job.matchPercentage),
            ),
            jobCount: scored.length,
            role: query || analysis.targetRole,
            updatedAt: new Date(),
          };

          await analysis.save();
        }
      } catch (saveError) {
        // Persistence is best-effort; still return the matches
        console.log("Failed to persist job match summary:", saveError.message);
      }
    }

    return res.status(200).json({ jobs: enriched });
  } catch (error) {
    if (error.code === "NO_ADZUNA_KEYS") {
      return res.status(400).json({
        msg: "Job matching is unavailable: Adzuna API keys are not configured.",
        error: error.message,
      });
    }

    console.log("Job match error:", error);

    return res.status(500).json({
      msg: "Failed to match jobs",
      error: error.message,
    });
  }
};
