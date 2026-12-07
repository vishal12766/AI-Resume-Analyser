import { React, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../contexts/authContext";

import Stats from "../components/stats";
import AiInsights from "../components/aiInsights";
import UploadResume from "../components/uploadResume";
import Jobsearch from "../components/jobsearch";
import Progress from "../components/progress";

import { useResume } from "../contexts/resumeContext";

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [Resume_Score, setResume_Score] = useState(0);
  const [Skill_Progress, setSkill_Progress] = useState(0);
  const [Job_Matches, setJob_Matches] = useState(0);
  const [Roadmap_Progress, setRoadmap_Progress] = useState(0);

  const {
    file,
    fileName,
    resumeId,
    targetRole,
    setTargetRole,
    loading,
    analyzing,
    analysis,
    handleFileSelect,
    handleAnalyze,
  } = useResume();

  // Analyze resume from Dashboard
  const analyzeFromDashboard = async () => {
    const result = await handleAnalyze();

    if (result) {
      navigate("/resume");
    }
  };

  console.log(analysis);

  return (
    <div className="min-h-screen">
      <main className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 py-10">
        {/* Welcome */}
        {user && (
          <section className="mb-10">
            <p className="text-sm text-blue-400 mb-2">✨ AI Career Copilot</p>

            <h1 className="text-3xl md:text-4xl font-bold">
              Good morning, {user.Name} 👋
            </h1>

            <p className="text-slate-400 mt-2">
              Here's what's happening with your career journey.
            </p>
          </section>
        )}

        {/* Stats */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <Stats
            title="Resume Score"
            score={analysis ? `${analysis.score}/100` : "--"}
            increment={analysis ? "AI analyzed" : "Upload resume"}
            icon={<i className="fa-regular fa-file-lines text-blue-400"></i>}
          />

          <Stats
            title="Skill Progress"
            score={
              analysis?.skillProgress?.overallPercentage !== undefined
                ? `${analysis.skillProgress.overallPercentage}%`
                : "--"
            }
            icon={<i className="fa-solid fa-brain text-purple-400"></i>}
          />

          <Stats
            title="Job Matches"
            score={Job_Matches}
            icon={<i className="fa-solid fa-briefcase text-cyan-400"></i>}
          />

          <Stats
            title="Roadmap Progress"
            score={`${Roadmap_Progress}%`}
            icon={<i className="fa-solid fa-route text-pink-400"></i>}
          />
        </section>

        {/* Upload + Progress */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upload Resume */}
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-xl p-7">
            <UploadResume
              file={file}
              resumeId={resumeId}
              targetRole={targetRole}
              setTargetRole={setTargetRole}
              loading={loading}
              analyzing={analyzing}
              onFileSelect={handleFileSelect}
              onAnalyze={analyzeFromDashboard}
              fileName={fileName}
            />
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.05] backdrop-blur-xl p-6">
            <Progress analysis={analysis} />
          </div>
        </section>

        {/* Ai Insights + Job Search */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div className="lg:col-span-2 rounded-3xl border border-white/10 bg-white/[0.05] backdrop-blur-xl p-6">
            <AiInsights analysis={analysis} />
          </div>

          {/* Job Search */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.05] backdrop-blur-xl p-7">
            <Jobsearch />
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
