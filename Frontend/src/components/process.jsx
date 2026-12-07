import React from "react";
import ProcessCards from "./processCards";

const process = () => {
  return (
    <div>
      <div>
        {/* Heading */}
        <div className="mt-20 text-center">
          <p className="text-blue-400 px-1 bg-slate-800 inline-block rounded-3xl font-semibold text-[15px]">
            Simple Process
          </p>

          <p className="text-3xl font-bold mt-4">
            How It Works
          </p>
        </div>

        {/* Cards */}
        <div className="relative mx-auto my-4 grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {/* Card 1 */}
          <ProcessCards
            step="STEP 01"
            title="Upload your resume"
            description="Share your latest resume in seconds."
            icon={
              <i className="fa-solid fa-upload text-xl text-blue-500"></i>
            }
          />

          {/* Arrow 1 */}
          <i className="hidden lg:block absolute left-[24%] top-1/2 -translate-y-1/2 fa-solid fa-arrow-right-long text-2xl text-[#C77DFF]"></i>

          {/* Card 2 */}
          <ProcessCards
            step="STEP 02"
            title="Let AI Analyze Your Profile"
            description="Get your resume score, skill assessment and insights."
            icon={
              <i className="fa-solid fa-brain text-xl text-yellow-500"></i>
            }
          />

          {/* Arrow 2 */}
          <i className="hidden lg:block absolute left-[49%] top-1/2 -translate-y-1/2 fa-solid fa-arrow-right-long text-2xl text-[#C77DFF]"></i>

          {/* Card 3 */}
          <ProcessCards
            step="STEP 03"
            title="Discover Skill Gaps"
            description="Find what you need to learn and improve."
            icon={
              <i className="fa-solid fa-magnifying-glass-chart text-xl text-red-500"></i>
            }
          />

          {/* Arrow 3 */}
          <i className="hidden lg:block absolute left-[74%] top-1/2 -translate-y-1/2 fa-solid fa-arrow-right-long text-2xl text-[#C77DFF]"></i>

          {/* Card 4 */}
          <ProcessCards
            step="STEP 04"
            title="Get Personalized Recommendations"
            description="Receive job matches, career roadmap and next steps."
            icon={
              <i className="fa-solid fa-rocket text-xl text-green-400"></i>
            }
          />

        </div>
      </div>
    </div>
  );
};

export default process;
