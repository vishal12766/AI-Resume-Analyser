import React from "react";

const AiInsights = ({ analysis }) => {

  // =========================
  // EMPTY STATE
  // =========================

  if (!analysis) {
    return (
      <div>

        <div className="flex items-center justify-between">

          <div>
            <p className="text-blue-400 text-xs font-semibold uppercase tracking-wider">
              AI Insights
            </p>

            <h2 className="text-xl font-bold mt-1">
              Your Career Analysis
            </h2>
          </div>

          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
            <i className="fa-solid fa-wand-magic-sparkles text-blue-400"></i>
          </div>

        </div>


        <div className="mt-6 rounded-2xl border border-white/5 bg-white/[0.03] p-5">

          <div className="flex items-center gap-4">

            <div className="w-11 h-11 rounded-xl bg-blue-500/10 flex items-center justify-center">
              <i className="fa-solid fa-file-circle-plus text-blue-400"></i>
            </div>

            <div>

              <p className="text-sm font-medium">
                No analysis yet
              </p>

              <p className="text-xs text-slate-500 mt-1">
                Upload and analyze your resume to unlock personalized insights.
              </p>

            </div>

          </div>

        </div>

      </div>
    );
  }


  return (
    <div>

      {/* =========================
          HEADER
      ========================= */}

      <div className="flex items-center justify-between">

        <div>

          <p className="text-blue-400 text-xs font-semibold uppercase tracking-wider">
            AI Insights
          </p>

          <h2 className="text-xl font-bold mt-1">
            Your Career Analysis
          </h2>

        </div>


        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">

          <i className="fa-solid fa-wand-magic-sparkles text-blue-400"></i>

        </div>

      </div>



      {/* =========================
          STRENGTHS
      ========================= */}

      {analysis.strengths?.length > 0 && (

        <div className="mt-6">

          <div className="flex items-center gap-2 mb-3">

            <div className="w-7 h-7 rounded-lg bg-emerald-500/10 flex items-center justify-center">

              <i className="fa-solid fa-check text-emerald-400 text-xs"></i>

            </div>

            <div>

              <h3 className="text-sm font-semibold">
                Your Strengths
              </h3>

              <p className="text-[11px] text-slate-500">
                What your resume does well
              </p>

            </div>

          </div>


          <div className="space-y-2">

            {analysis.strengths.map((strength, index) => (

              <div
                key={index}
                className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.025] p-3 hover:bg-white/[0.05] transition"
              >

                <span className="mt-0.5 text-emerald-400 text-xs">
                  <i className="fa-solid fa-circle-check"></i>
                </span>

                <p className="text-xs leading-5 text-slate-300">
                  {strength}
                </p>

              </div>

            ))}

          </div>

        </div>

      )}


      {/* =========================
          SKILL GAPS
      ========================= */}

      {analysis.missingSkills?.length > 0 && (

        <div className="mt-6">

          <div className="flex items-center gap-2 mb-3">

            <div className="w-7 h-7 rounded-lg bg-amber-500/10 flex items-center justify-center">

              <i className="fa-solid fa-triangle-exclamation text-amber-400 text-xs"></i>

            </div>

            <div>

              <h3 className="text-sm font-semibold">
                Skill Gaps
              </h3>

              <p className="text-[11px] text-slate-500">
                Skills worth improving
              </p>

            </div>

          </div>


          <div className="flex flex-wrap gap-2">

            {analysis.missingSkills.map((skill, index) => (

              <span
                key={index}
                className="px-3 py-1.5 rounded-lg border border-amber-400/10 bg-amber-400/[0.06] text-xs text-amber-300"
              >
                {skill}
              </span>

            ))}

          </div>

        </div>

      )}


      {/* =========================
          RECOMMENDATIONS
      ========================= */}

      {analysis.suggestions?.length > 0 && (

        <div className="mt-6">

          <div className="flex items-center gap-2 mb-3">

            <div className="w-7 h-7 rounded-lg bg-purple-500/10 flex items-center justify-center">

              <i className="fa-solid fa-lightbulb text-purple-400 text-xs"></i>

            </div>

            <div>

              <h3 className="text-sm font-semibold">
                AI Recommendations
              </h3>

              <p className="text-[11px] text-slate-500">
                Suggested next steps
              </p>

            </div>

          </div>


          <div className="space-y-2">

            {analysis.suggestions.map((suggestion, index) => (

              <div
                key={index}
                className="flex gap-3 rounded-xl border border-purple-500/10 bg-purple-500/[0.035] p-3"
              >

                <div className="w-6 h-6 shrink-0 rounded-lg bg-purple-500/10 flex items-center justify-center">

                  <span className="text-[10px] font-bold text-purple-400">
                    {index + 1}
                  </span>

                </div>


                <p className="text-xs leading-5 text-slate-300">
                  {suggestion}
                </p>

              </div>

            ))}

          </div>

        </div>

      )}

    </div>
  );
};

export default AiInsights;
