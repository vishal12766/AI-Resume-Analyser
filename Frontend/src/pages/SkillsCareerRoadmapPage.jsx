import React, { useEffect, useState } from "react";
import { useResume } from "../contexts/resumeContext";

const API = "http://localhost:3001";

const STAGES = [
  { key: "beginner", label: "Beginner" },
  { key: "intermediate", label: "Intermediate" },
  { key: "advanced", label: "Advanced" },
];

const SkillsCareerRoadmapPage = () => {
  const { targetRole } = useResume();

  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [addingStage, setAddingStage] = useState(null);
  const [newTitle, setNewTitle] = useState("");
  const [newHours, setNewHours] = useState("");

  useEffect(() => {
    const loadRoadmap = async () => {
      try {
        const response = await fetch(`${API}/roadmap/latest`, {
          credentials: "include",
        });

        if (!response.ok) {
          setError("no-roadmap");
          return;
        }

        const data = await response.json();
        setRoadmap(data.roadmap);
      } catch (err) {
        console.log("Load roadmap error:", err);
        setError("failed");
      } finally {
        setLoading(false);
      }
    };

    loadRoadmap();
  }, []);

  const toggleTask = async (taskId) => {
    try {
      const response = await fetch(`${API}/roadmap/task/${taskId}`, {
        method: "PATCH",
        credentials: "include",
      });

      if (!response.ok) return;

      const data = await response.json();

      setRoadmap((prev) => {
        if (!prev) return prev;

        const updated = { ...prev };

        STAGES.forEach(({ key }) => {
          updated[key] = prev[key].map((task) =>
            task.taskId === data.taskId
              ? { ...task, completed: data.completed }
              : task,
          );
        });

        return updated;
      });
    } catch (err) {
      console.log("Toggle task error:", err);
    }
  };

  const addTask = async (stage) => {
    if (!newTitle.trim()) return;

    try {
      const response = await fetch(`${API}/roadmap/task`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          stage,
          title: newTitle.trim(),
          estimatedHours: Number(newHours) || 0,
        }),
      });

      if (!response.ok) return;

      const data = await response.json();

      setRoadmap((prev) => ({
        ...prev,
        [stage]: [...prev[stage], data.task],
      }));

      setAddingStage(null);
      setNewTitle("");
      setNewHours("");
    } catch (err) {
      console.log("Add task error:", err);
    }
  };

  const toggleStage = async (stage, completed) => {
    try {
      const response = await fetch(`${API}/roadmap/stage/${stage}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ completed }),
      });

      if (!response.ok) return;

      const data = await response.json();

      setRoadmap((prev) => ({
        ...prev,
        [stage]: prev[stage].map((task) => ({
          ...task,
          completed: data.completed,
        })),
      }));
    } catch (err) {
      console.log("Toggle stage error:", err);
    }
  };

  if (loading) {
    return (
      <p className="max-w-7xl mx-auto px-6 lg:px-10 py-10 text-slate-400">
        Loading roadmap...
      </p>
    );
  }

  if (error === "no-roadmap") {
    return (
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
        <h1 className="text-4xl font-bold">Skills & Career Roadmap</h1>
        <p className="text-slate-400 mt-2">
          A personalized learning plan based on your resume.
        </p>

        <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.05] p-10 text-center backdrop-blur-xl">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-500/10">
            <i className="fa-solid fa-route text-2xl text-purple-400"></i>
          </div>

          <h2 className="mt-5 text-2xl font-bold">No roadmap yet</h2>

          <p className="mt-2 text-slate-400">
            Upload and analyze your resume to generate your roadmap
            {targetRole ? ` for ${targetRole}` : ""}.
          </p>
        </div>
      </div>
    );
  }

  const allTasks = STAGES.flatMap(({ key }) => roadmap[key] || []);
  const completedCount = allTasks.filter((t) => t.completed).length;
  const progress =
    allTasks.length > 0
      ? Math.round((completedCount / allTasks.length) * 100)
      : 0;

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
      {/* Header */}
      <section className="mb-8">
        <p className="text-purple-400 text-xs font-semibold uppercase tracking-wider">
          Learning Roadmap
        </p>

        <h1 className="text-4xl font-bold mt-1">
          Skills & Career Roadmap
        </h1>

        <p className="text-slate-400 mt-2">
          Your personalized plan for{" "}
          <span className="text-white font-semibold">
            {roadmap.targetRole}
          </span>
          {roadmap.totalEstimatedHours
            ? ` · ~${roadmap.totalEstimatedHours} hours total`
            : ""}
        </p>
      </section>

      {/* Progress */}
      <section className="rounded-3xl border border-white/10 bg-white/[0.05] p-7 backdrop-blur-xl mb-8">
        <div className="flex justify-between text-sm mb-3">
          <span className="text-slate-300">Overall Progress</span>
          <span className="text-slate-400">
            {completedCount}/{allTasks.length} tasks · {progress}%
          </span>
        </div>

        <div className="h-2.5 bg-white/5 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </section>

      {/* Stages */}
      {STAGES.map(({ key, label }) => {
        const tasks = roadmap[key] || [];
        const allDone =
          tasks.length > 0 && tasks.every((task) => task.completed);

        return (
          <section key={key} className="mb-10">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h2 className="text-xl font-bold">{label}</h2>

              <div className="flex gap-2">
                <button
                  onClick={() => toggleStage(key, !allDone)}
                  disabled={tasks.length === 0}
                  className="text-xs px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 transition disabled:opacity-40"
                >
                  {allDone ? "Reset stage" : "Mark stage complete"}
                </button>

                <button
                  onClick={() => {
                    setAddingStage(addingStage === key ? null : key);
                    setNewTitle("");
                    setNewHours("");
                  }}
                  className="text-xs px-3 py-1.5 rounded-lg border border-blue-400/20 bg-blue-500/[0.08] text-blue-300 hover:bg-blue-500/[0.16] transition"
                >
                  <i className="fa-solid fa-plus mr-1.5"></i>
                  Add task
                </button>
              </div>
            </div>

            {/* Add task form */}
            {addingStage === key && (
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 mb-4 backdrop-blur-xl">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Task title"
                    className="md:col-span-3 rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white outline-none focus:border-blue-400/50"
                  />

                  <input
                    type="number"
                    value={newHours}
                    onChange={(e) => setNewHours(e.target.value)}
                    placeholder="Hours"
                    min="0"
                    className="rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white outline-none focus:border-blue-400/50"
                  />
                </div>

                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => addTask(key)}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-xs font-semibold hover:opacity-90 transition"
                  >
                    Save task
                  </button>

                  <button
                    onClick={() => setAddingStage(null)}
                    className="px-4 py-2 rounded-xl border border-white/10 bg-white/5 text-xs font-semibold text-slate-300 hover:bg-white/10 transition"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {tasks.length === 0 ? (
              <p className="text-sm text-slate-500">
                No tasks yet. Add your own above.
              </p>
            ) : (
              <div className="space-y-4">
                {tasks.map((task) => (
                  <div
                    key={task.taskId}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl"
                  >
                    <div className="flex items-start gap-4">
                      <button
                        onClick={() => toggleTask(task.taskId)}
                        className={`mt-0.5 w-6 h-6 shrink-0 rounded-md border flex items-center justify-center transition ${
                          task.completed
                            ? "bg-emerald-500 border-emerald-500 text-white"
                            : "border-white/20 hover:border-white/40"
                        }`}
                        title="Toggle complete"
                      >
                        {task.completed && (
                          <i className="fa-solid fa-check text-xs"></i>
                        )}
                      </button>

                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-3">
                          <h3
                            className={`font-semibold ${
                              task.completed
                                ? "line-through text-slate-500"
                                : "text-white"
                            }`}
                          >
                            {task.title}
                          </h3>

                          {task.difficulty && (
                            <span className="text-[10px] px-2 py-0.5 rounded-md border border-white/10 bg-white/5 text-slate-400">
                              {task.difficulty}
                            </span>
                          )}

                          {task.estimatedHours ? (
                            <span className="text-[10px] px-2 py-0.5 rounded-md border border-white/10 bg-white/5 text-slate-400">
                              ~{task.estimatedHours}h
                            </span>
                          ) : null}
                        </div>

                        {task.relatedSkill && (
                          <p className="text-xs text-blue-400 mt-1">
                            Skill: {task.relatedSkill}
                          </p>
                        )}

                        {task.description && (
                          <p className="text-sm text-slate-400 mt-2 leading-6">
                            {task.description}
                          </p>
                        )}

                        {task.practicalAssignment && (
                          <p className="text-xs text-slate-500 mt-2">
                            <span className="text-slate-400">
                              Practice:
                            </span>{" "}
                            {task.practicalAssignment}
                          </p>
                        )}

                        {task.resources?.length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-3">
                            {task.resources.map((resource, i) => (
                              <a
                                key={i}
                                href={resource.url}
                                target="_blank"
                                rel="noreferrer"
                                className="text-xs px-3 py-1.5 rounded-lg border border-blue-400/20 bg-blue-500/[0.08] text-blue-300 hover:bg-blue-500/[0.16] transition"
                              >
                                <i className="fa-solid fa-link mr-1.5"></i>
                                {resource.title || "Resource"}
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        );
      })}

      {/* Weekly plan */}
      {roadmap.weeklyPlan?.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4">Weekly Plan</h2>

          <div className="grid md:grid-cols-2 gap-4">
            {roadmap.weeklyPlan.map((week, i) => (
              <div
                key={i}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl"
              >
                <h3 className="font-semibold text-blue-400">
                  Week {week.week}
                </h3>

                {week.goals?.length > 0 && (
                  <ul className="mt-3 space-y-1 text-sm text-slate-300 list-disc list-inside">
                    {week.goals.map((goal, gi) => (
                      <li key={gi}>{goal}</li>
                    ))}
                  </ul>
                )}

                {week.expectedOutcome && (
                  <p className="text-xs text-slate-500 mt-3">
                    Outcome: {week.expectedOutcome}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default SkillsCareerRoadmapPage;
