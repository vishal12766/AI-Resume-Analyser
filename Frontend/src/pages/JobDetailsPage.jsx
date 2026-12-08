import React, { useEffect } from "react";
import { useResume } from "../contexts/resumeContext";
import { useJobs } from "../contexts/jobsContext";

const JobDetailsPage = () => {
  const { targetRole } = useResume();

  const {
    query,
    setQuery,
    location,
    setLocation,
    jobs,
    loading,
    matched,
    error,
    searched,
    runSearch,
  } = useJobs();

  // Prefill the query with the target role until the user searches or edits it
  useEffect(() => {
    if (!searched && !query && targetRole) {
      setQuery(targetRole);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetRole]);

  const formatSalary = (job) => {
    if (!job.salaryMin && !job.salaryMax) return null;

    const format = (value) =>
      value ? Math.round(value).toLocaleString() : "?";

    return `₹${format(job.salaryMin)} - ₹${format(job.salaryMax)}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
      {/* Header */}
      <section className="mb-8">
        <p className="text-cyan-400 text-xs font-semibold uppercase tracking-wider">
          Job Matching
        </p>

        <h1 className="text-4xl font-bold mt-1">Find Your Next Role</h1>

        <p className="text-slate-400 mt-2">
          Search live job listings and see how well they match your resume.
        </p>
      </section>

      {/* Search bar */}
      <section className="rounded-3xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-xl mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-slate-400">
              Role / Keywords
            </label>

            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. Frontend Developer"
              className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400/50"
            />
          </div>

          <div>
            <label className="text-xs text-slate-400">Location</label>

            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Bangalore"
              className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white outline-none focus:border-cyan-400/50"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mt-5">
          <button
            onClick={() => runSearch("search")}
            disabled={loading}
            className="px-5 py-2.5 rounded-xl bg-white/10 border border-white/10 text-sm font-semibold hover:bg-white/20 transition disabled:opacity-50"
          >
            <i className="fa-solid fa-magnifying-glass mr-2"></i>
            Search Jobs
          </button>

          <button
            onClick={() => runSearch("match")}
            disabled={loading}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-sm font-semibold hover:opacity-90 transition disabled:opacity-50"
          >
            <i className="fa-solid fa-wand-magic-sparkles mr-2"></i>
            {loading ? "Working..." : "Match With My Resume"}
          </button>
        </div>
      </section>

      {/* Error */}
      {error && (
        <div className="rounded-2xl border border-amber-400/20 bg-amber-400/[0.06] p-5 text-sm text-amber-300 mb-6">
          {error}
        </div>
      )}

      {/* Results */}
      {loading && (
        <p className="text-slate-400">Fetching jobs...</p>
      )}

      {!loading && searched && jobs.length === 0 && !error && (
        <p className="text-slate-400">No jobs found. Try other keywords.</p>
      )}

      <div className="space-y-4">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold">{job.title}</h3>

                <p className="text-sm text-slate-400 mt-1">
                  {job.company}
                  {job.location ? ` · ${job.location}` : ""}
                </p>

                {formatSalary(job) && (
                  <p className="text-xs text-emerald-400 mt-1">
                    {formatSalary(job)}
                  </p>
                )}
              </div>

              {matched && job.matchPercentage !== null && (
                <div className="shrink-0 text-center">
                  <div className="w-16 h-16 rounded-full border-4 border-cyan-400/40 flex items-center justify-center">
                    <span className="font-bold text-cyan-300">
                      {job.matchPercentage}%
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1">Match</p>
                </div>
              )}
            </div>

            {job.description && (
              <p className="text-sm text-slate-400 mt-4 leading-6 line-clamp-3">
                {job.description}
              </p>
            )}

            {matched && job.matchReason && (
              <p className="text-xs text-slate-500 mt-3">
                <span className="text-slate-400">Why: </span>
                {job.matchReason}
              </p>
            )}

            {matched && job.missingRequirements?.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {job.missingRequirements.map((req, i) => (
                  <span
                    key={i}
                    className="text-[11px] px-2.5 py-1 rounded-lg border border-amber-400/15 bg-amber-400/[0.06] text-amber-300"
                  >
                    {req}
                  </span>
                ))}
              </div>
            )}

            {job.url && (
              <a
                href={job.url}
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-4 px-4 py-2 rounded-xl bg-white/10 border border-white/10 text-xs font-semibold hover:bg-white/20 transition"
              >
                View & Apply
                <i className="fa-solid fa-arrow-up-right-from-square ml-2"></i>
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default JobDetailsPage;
