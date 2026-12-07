
import React from "react";

const Stats = ({ title, score, increment, icon }) => {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] backdrop-blur-xl p-5 hover:border-blue-500/40 transition">

      {/* Top Row */}

      <div className="flex justify-between items-start">

        {/* Icon */}

        <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
          {icon}
        </div>


        {/* Increment / Status */}

        {increment && (
          <span className="text-xs text-emerald-400">
            {increment}
          </span>
        )}

      </div>


      {/* Title */}

      <p className="text-slate-400 text-sm mt-5">
        {title}
      </p>


      {/* Score */}

      <h2 className="text-3xl font-bold mt-1">
        {score}
      </h2>

    </div>
  );
};

export default Stats;
