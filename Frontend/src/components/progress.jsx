import React from "react";

const Progress = ({ analysis }) => {

  // No analysis yet
  if (!analysis) {
    return (
      <div>

        <p className="text-purple-400 text-xs font-semibold uppercase tracking-wider">
          Your Progress
        </p>

        <h2 className="text-xl font-bold mt-1 mb-7">
          Career Journey
        </h2>

        <div className="flex justify-center mb-8">

          <div className="relative w-40 h-40 rounded-full border-[12px] border-white/5 flex items-center justify-center">

            <div className="text-center">

              <p className="text-3xl font-bold">
                --
              </p>

              <p className="text-xs text-slate-500">
                Overall
              </p>

            </div>

          </div>

        </div>

        <p className="text-center text-sm text-slate-400">
          Analyze your resume to see your career progress.
        </p>

      </div>
    );
  }


  // =========================
  // CALCULATE PROGRESS
  // =========================

  const resumeScore = analysis.score || 0;

  const strengthsCount =
    analysis.strengths?.length || 0;

  const missingSkillsCount =
    analysis.missingSkills?.length || 0;


  // Temporary skill progress calculation
  const skillProgress = Math.max(
    0,
    Math.min(
      100,
      100 - missingSkillsCount * 10
    )
  );


  // Job readiness: prefer the real match score from "Match With My Resume",
  // otherwise fall back to an estimate from the resume analysis
  const jobReadiness =
    typeof analysis.jobMatch?.averageMatch === "number"
      ? analysis.jobMatch.averageMatch
      : Math.round((resumeScore + skillProgress) / 2);


  // Overall progress
  const overallProgress = Math.round(
    (resumeScore + skillProgress + jobReadiness) / 3
  );


  return (
    <div>

      {/* HEADER */}

      <p className="text-purple-400 text-xs font-semibold uppercase tracking-wider">
        Your Progress
      </p>

      <h2 className="text-xl font-bold mt-1 mb-7">
        Career Journey
      </h2>


      {/* CIRCULAR PROGRESS */}

      <div className="flex justify-center mb-8">

        <div className="relative w-40 h-40 rounded-full border-[12px] border-white/5 flex items-center justify-center">

          <div
            className="absolute inset-[-12px] rounded-full border-[12px] border-transparent border-t-purple-500 border-r-blue-500"
            style={{
              transform: `rotate(${overallProgress * 3.6 - 30}deg)`,
            }}
          ></div>


          <div className="text-center">

            <p className="text-3xl font-bold">
              {overallProgress}%
            </p>

            <p className="text-xs text-slate-500">
              Overall
            </p>

          </div>

        </div>

      </div>


      {/* PROGRESS ITEMS */}

      <div className="space-y-5">


        {/* RESUME */}

        <div>

          <div className="flex justify-between text-xs mb-2">

            <span className="text-slate-300">
              Resume
            </span>

            <span className="text-slate-500">
              {resumeScore}%
            </span>

          </div>


          <div className="h-2 bg-white/5 rounded-full overflow-hidden">

            <div
              className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
              style={{
                width: `${resumeScore}%`,
              }}
            ></div>

          </div>

        </div>


        {/* SKILLS */}

        <div>

          <div className="flex justify-between text-xs mb-2">

            <span className="text-slate-300">
              Skills
            </span>

            <span className="text-slate-500">
              {skillProgress}%
            </span>

          </div>


          <div className="h-2 bg-white/5 rounded-full overflow-hidden">

            <div
              className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
              style={{
                width: `${skillProgress}%`,
              }}
            ></div>

          </div>

        </div>


        {/* JOB READINESS */}

        <div>

          <div className="flex justify-between text-xs mb-2">

            <span className="text-slate-300">
              Job Readiness
            </span>

            <span className="text-slate-500">
              {jobReadiness}%
            </span>

          </div>


          <div className="h-2 bg-white/5 rounded-full overflow-hidden">

            <div
              className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
              style={{
                width: `${jobReadiness}%`,
              }}
            ></div>

          </div>

        </div>


      </div>

    </div>
  );
};

export default Progress;
