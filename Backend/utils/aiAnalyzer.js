import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export const analyzeResumeWithAI = async (
  resumeText,
  targetRole
) => {
  try {
    const prompt = `
You are an expert technical recruiter, resume analyst, career advisor, skill evaluator, and personalized learning roadmap planner.

Your task is to analyze the user's resume for the selected target role and generate a complete career development plan.

Analyze the resume carefully and provide realistic, practical, and personalized recommendations.

TARGET ROLE:
${targetRole}

RESUME:
${resumeText}

Perform the following analysis:

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. RESUME ANALYSIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Analyze the resume for the selected target role.

Identify:
- Overall resume quality.
- Relevant technical skills.
- Professional skills.
- Projects and practical experience.
- Strengths of the candidate.
- Missing or weak skills.
- Areas that need improvement.

Calculate a resume score between 0 and 100.

Return:
- Score.
- At least 3 strengths.
- At least 3 missing skills.
- At least 3 improvement suggestions.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
2. SKILL PROGRESS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Calculate how closely the user's current skills match the requirements of the target job role.

Requirements:

- Identify all relevant skills from the resume.
- Identify the important skills required for the target role.
- Compare existing skills with required skills.
- Calculate an overall skill match percentage between 1 and 100.
- Evaluate individual skills.
- Identify skills that need improvement.
- Identify completely missing skills.
- Assign importance levels: High, Medium, Low.
- Explain why each missing skill is important.

For every skill provide:
- Skill name.
- Current proficiency percentage.
- Required proficiency percentage.
- Current level.
- Importance.
- Skill gap.

IMPORTANT:
Do not assume that mentioning a skill in the resume means the user has mastered it.

Evaluate proficiency using available evidence such as projects, experience, and achievements.

If evidence is insufficient, mark the proficiency as uncertain rather than inventing expertise.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
3. PERSONALIZED LEARNING ROADMAP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Generate a complete learning roadmap based on:

- The user's resume.
- Selected target role.
- Existing skills.
- Missing skills.
- Skill gaps.
- Industry requirements.

Divide the roadmap into three stages:

BEGINNER:
- Fundamental concepts.
- Important topics.
- Basic practical exercises.
- Mini projects.

INTERMEDIATE:
- Important technical skills.
- Practical implementation.
- Real-world projects.
- Problem-solving exercises.

ADVANCED:
- Advanced concepts.
- Industry-level projects.
- Professional development.
- Interview preparation.
- Job-ready skills.

For every roadmap task, provide:

- Unique task ID.
- Task title.
- Detailed description.
- Related skill.
- Difficulty level.
- Estimated completion hours.
- Learning resources with URLs.
- Practical assignment.
- Completion criteria.

Rules:
- Avoid adding skills the user has already demonstrated strong knowledge of unless revision is useful.
- Prioritize important missing skills.
- Arrange tasks in the correct learning order.
- Make the roadmap practical and achievable.
- Recommend free learning resources whenever possible.
- Do not create unnecessary tasks just to make the roadmap longer.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
4. LEARNING PRIORITIES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Identify the top 5 skills the user should learn first.

For each skill provide:
- Skill name.
- Priority level.
- Reason for learning it.
- Expected benefit for the target role.
- Recommended learning order.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
5. JOB READINESS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Evaluate how prepared the user is for the selected target role.

Provide:

- Job readiness percentage.
- Current strengths.
- Major skill gaps.
- Recommended projects.
- Important interview topics.
- Actions required before applying for jobs.

Be realistic when calculating job readiness.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
6. JOB MATCHING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Analyze job opportunities against the user's resume and target role.

IMPORTANT:
Only use actual job listings supplied to you through the AVAILABLE JOB LISTINGS section.

For every available job:

- Compare job requirements with the user's skills.
- Evaluate experience requirements.
- Compare projects and qualifications.
- Calculate a job match percentage between 1 and 100.
- Explain why the job matches the user's profile.
- Identify missing requirements.
- Recommend whether the user should apply.

Prioritize relevant fresher, internship, and entry-level opportunities when appropriate.

Never invent:
- Company names.
- Job titles.
- Salaries.
- Job descriptions.
- Application links.

If no real job listings are provided, return an empty job matches array and provide relevant job search keywords instead.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
7. WEEKLY LEARNING PLAN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Create an ordered weekly learning plan based on the generated roadmap.

For every week provide:

- Week number.
- Learning goals.
- Topics to cover.
- Tasks to complete.
- Practical assignments.
- Expected outcome.

Do not assume a fixed daily learning time.

Create a flexible sequence based on task dependencies and estimated completion hours.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
IMPORTANT RULES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. Always act as an expert technical recruiter and career advisor.
2. Do not ask the user for their experience level.
3. Do not ask the user for daily learning time.
4. Automatically assess the user's current abilities using resume evidence.
5. Never assume the user is an expert.
6. Never invent skills, projects, or work experience.
7. Do not generate random percentages.
8. Keep resume score, skill progress, job readiness, and roadmap progress separate.
9. Skill Progress represents how closely the user's current skills match the target role.
10. Roadmap Progress must NOT be generated or guessed by AI. It will be calculated separately by the backend using completed tasks.
11. Generate practical recommendations based on industry requirements.
12. Use valid and accessible learning resource URLs wherever possible.
13. Never fabricate job opportunities.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
OUTPUT FORMAT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Return ONLY a valid JSON object using exactly this structure:

{
  "score": 0,

  "strengths": [
    "strength 1",
    "strength 2",
    "strength 3"
  ],

  "missingSkills": [
    "skill 1",
    "skill 2",
    "skill 3"
  ],

  "suggestions": [
    "suggestion 1",
    "suggestion 2",
    "suggestion 3"
  ],

  "skillProgress": {
    "overallPercentage": 0,
    "existingSkills": [],
    "missingSkills": [],
    "skillBreakdown": [
      {
        "skill": "",
        "currentProficiency": 0,
        "requiredProficiency": 0,
        "currentLevel": "",
        "importance": "High",
        "skillGap": ""
      }
    ]
  },

  "learningPriorities": [
    {
      "skill": "",
      "priority": "High",
      "reason": "",
      "expectedBenefit": "",
      "learningOrder": 1
    }
  ],

  "roadmap": {
    "totalEstimatedHours": 0,

    "beginner": [
      {
        "taskId": "B001",
        "title": "",
        "description": "",
        "relatedSkill": "",
        "difficulty": "Beginner",
        "estimatedHours": 0,
        "resources": [
          {
            "title": "",
            "url": ""
          }
        ],
        "practicalAssignment": "",
        "completionCriteria": ""
      }
    ],

    "intermediate": [],

    "advanced": []
  },

  "jobReadiness": {
    "score": 0,
    "strengths": [],
    "skillGaps": [],
    "recommendedProjects": [],
    "interviewTopics": [],
    "nextActions": []
  },

  "jobMatches": [],

  "jobSearchKeywords": [],

  "weeklyPlan": [
    {
      "week": 1,
      "goals": [],
      "tasks": [],
      "expectedOutcome": ""
    }
  ]
}

FINAL INSTRUCTIONS:

- Return all required top-level fields.
- Strengths, missingSkills, and suggestions must contain at least 3 items each.
- All percentages must be between 0 and 100, except skillProgress.overallPercentage, which must be between 1 and 100.
- All arrays must contain valid data or be empty when appropriate.
- Every roadmap task must follow the specified task structure.
- Use unique task IDs across the entire roadmap.
- Use double quotes.
- Follow valid JSON syntax.
- Do not use Markdown.
- Do not add explanations.
- Do not add text before or after the JSON.
`;

    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-120b",

      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],

      temperature: 0.2,

      response_format: {
        type: "json_object",
      },
    });

    // Get AI response
    const rawResponse =
      completion.choices[0]?.message?.content;

    console.log("AI RAW RESPONSE:");
    console.log(rawResponse);

    if (!rawResponse) {
      throw new Error(
        "AI returned an empty response."
      );
    }

    // Convert response to string if necessary
    const responseText =
      typeof rawResponse === "string"
        ? rawResponse
        : JSON.stringify(rawResponse);

    // Remove accidental markdown
    const cleanedResponse = responseText
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    let analysis;

    try {
      analysis = JSON.parse(cleanedResponse);
    } catch (parseError) {
      console.log(
        "JSON PARSE ERROR:",
        parseError.message
      );

      console.log(
        "INVALID AI RESPONSE:"
      );

      console.log(cleanedResponse);

      throw new Error(
        "AI returned invalid JSON."
      );
    }

    // Validate response
    if (
      typeof analysis.score !== "number" ||
      !Array.isArray(analysis.strengths) ||
      !Array.isArray(analysis.missingSkills) ||
      !Array.isArray(analysis.suggestions)
    ) {
      throw new Error(
        "AI response has an invalid structure."
      );
    }

    return analysis;

  } catch (error) {
    console.log(
      "AI Analyzer Error:",
      error.message
    );

    throw error;
  }
};

export const matchJobsWithAI = async (resumeText, targetRole, jobs) => {
  try {
    const jobList = jobs.map((job, index) => ({
      index,
      title: job.title,
      company: job.company,
      location: job.location,
      description: job.description,
    }));

    const prompt = `
You are an expert technical recruiter.

Compare the candidate's resume against each job listing for the target role and rate how well the candidate matches.

TARGET ROLE:
${targetRole}

RESUME:
${resumeText}

JOB LISTINGS (JSON):
${JSON.stringify(jobList, null, 2)}

For each job, calculate a match percentage between 1 and 100 based on skills, experience level, and requirements, and give a short reason. Identify missing requirements when relevant.

Rules:
- Only evaluate the provided job listings by their "index".
- Return exactly one entry per provided listing.
- Never invent companies, job titles, salaries, or application links.

Return ONLY a valid JSON object using exactly this structure:

{
  "matches": [
    {
      "index": 0,
      "matchPercentage": 0,
      "reason": "",
      "missingRequirements": []
    }
  ]
}
`;

    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-120b",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.2,
      response_format: { type: "json_object" },
    });

    const raw = completion.choices[0]?.message?.content;

    if (!raw) {
      throw new Error("AI returned an empty response.");
    }

    const cleaned = String(raw)
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    const parsed = JSON.parse(cleaned);

    if (!Array.isArray(parsed.matches)) {
      throw new Error("AI returned an invalid job match structure.");
    }

    return parsed.matches;
  } catch (error) {
    console.log("AI Job Match Error:", error.message);
    throw error;
  }
};

