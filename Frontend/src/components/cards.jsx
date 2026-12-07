import React from "react";

const Cards = ({ head, body, icon }) => {
  return (
    <div className="group relative w-full h-full ">

      {/* Glow */}
      <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 blur-xl transition duration-500 group-hover:opacity-100"></div>

      {/* Card */}
      <div className="relative shadow shadow-white flex w-full h-[280px] flex-col rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-blue-400/30 hover:bg-white/[0.09]">

        {/* Icon */}
        <div className="mb-6 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-500/10 ring-1 ring-white/10">
          {icon}
        </div>

        {/* Title */}
        <h2 className="text-xl font-bold text-white">
          {head}
        </h2>

        {/* Description */}
        <p className="mt-3 text-sm leading-6 text-gray-400">
          {body}
        </p>
      </div>
    </div>
  );
};

export default Cards;