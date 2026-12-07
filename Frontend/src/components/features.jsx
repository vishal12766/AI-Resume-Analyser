import React from "react";
import Cards from "./cards";
import Logo from "./logo";


const features = () => {
  return (
    <div>
      <div className="mt-20 text-center ">
        <p className="text-blue-400 px-1 bg-slate-800 inline-block rounded-3xl font-semibold text-[15px]">Powerful Features</p>
        <p className="text-3xl font-bold my-4">Everything you need to move forward.</p>
        <p className="text-slate-400 text-[14px]">
          Our AI-powered platform gives you the tools and insights to build a
          better carrer.
        </p>
      </div>
      <div className="flex my-10 gap-6">
        <Cards
          head="Resume Analysis"
          body="Get detailed insights on your resume with AI-powered analysis and improvement suggestions."
          icon={<i className="fa-regular fa-file-lines text-blue-500"></i>}
        />
        <Cards
          head="Job Matching"
          body="Find the best job opportunities that match your skills, experience and goals."
          icon={<i className="fa-solid fa-briefcase text-green-500"></i>}
        />
        <Cards
          head="Skill Gap Analysis"
          body="Discover what skills you need to learn and get personalized recommendations."
          icon={<i className="fa-solid fa-magnifying-glass-chart text-slate-500"></i>}
        />
        <Cards
          head="Career Roadmap"
          body="Get a step-by-step plan to reach your dream career, with skills, projects and learning resources. "
          icon={<i className="fa-solid fa-timeline text-orange-500"></i>}
        />
        <Cards
          head="AI Career Assistant"
          body="Ask questions.get guidance and receive personalized advice anytime."
          icon={<img src="\public\logo.png" alt="Logo" />}
        />
      </div>
    </div>
  );
};

export default features;
