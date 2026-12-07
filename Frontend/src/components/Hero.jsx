import React from "react";

const Hero = () => {
  const skills = [
    { name: "React", value: 90 },
    { name: "JavaScript", value: 85 },
    { name: "Node.js", value: 78 },
    { name: "MongoDB", value: 72 },
  ];

  return (
    <div className="mt-20 px-6 text-white">
      <div className="mx-auto flex max-w-7xl items-center gap-12">

        {/* LEFT SIDE */}
        <div className="w-1/2">
          <h1 className="text-5xl font-bold leading-tight">
            Your Career,
            <span className="block bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Smarter with AI.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-gray-300">
            Analyze your resume, discover skill gaps, find better job matches,
            and get personalized career guidance — all in one place.
          </p>

          <div className="mt-8 hover:-translate-y-1 duration-500">
            <a
              className="rounded-lg bg-white px-6 py-3 font-semibold text-black transition hover:translate-x-9"
              href="/login"
            >
              Get Started →
            </a>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="relative w-1/2">

          {/* Glow */}
          <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-3xl" />

          {/* Dashboard */}
          <div className="relative rounded-3xl border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur-xl shadow-[#5A189A]">

            {/* Top */}
            <div className="grid grid-cols-2 gap-4">

              {/* Resume Score */}
              <div className="rounded-2xl bg-white/10 p-5">
                <p className="text-sm text-gray-300">
                  Resume Score
                </p>

                <div className="mt-5 flex justify-center">
                  <div className="flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-500 p-2">

                    <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-[#111827]">
                      <span className="text-3xl font-bold">
                        87
                      </span>

                      <span className="text-xs text-gray-400">
                        / 100
                      </span>
                    </div>

                  </div>
                </div>

                <p className="mt-4 text-center text-sm text-gray-300">
                  Excellent Resume
                </p>
              </div>

              {/* Skills */}
              <div className="rounded-2xl bg-white/10 p-5">
                <p className="text-sm text-gray-300">
                  Top Skills
                </p>

                <div className="mt-5 space-y-5">
                  {skills.map((skill) => (
                    <div key={skill.name}>

                      <div className="mb-1 flex justify-between text-xs">
                        <span>{skill.name}</span>
                        <span className="text-gray-400">
                          {skill.value}%
                        </span>
                      </div>

                      <div className="h-1.5 rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-blue-400 to-purple-500"
                          style={{ width: `${skill.value}%` }}
                        />
                      </div>

                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Bottom */}
            <div className="mt-4 grid grid-cols-2 gap-4">

              {/* Improvement */}
              <div className="rounded-2xl bg-white/10 p-5">
                <p className="text-sm font-semibold">
                  ✦ Recommended
                </p>

                <p className="mt-3 text-sm text-gray-300">
                  Improve your System Design skills to strengthen your profile.
                </p>
              </div>

              {/* AI */}
              <div className="rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-5">
                <p className="text-sm font-semibold text-blue-300">
                  AI Recommendation
                </p>

                <p className="mt-3 text-sm text-gray-300">
                  Learn System Design to improve your job readiness.
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Hero;