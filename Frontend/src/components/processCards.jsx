import React from "react";

const ProcessCards = ({ icon, step, title, description }) => {
  return (
    <div className="group h-[280px] w-full [perspective:1000px]">

      {/* Flip Container */}
      <div className="relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">

        {/* FRONT */}
        <div className="absolute inset-0 flex h-full w-full flex-col items-center justify-center rounded-3xl p-7 text-center [backface-visibility:hidden]">

          {/* Icon */}
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 ring-1 ring-white/10">
            {icon}
          </div>

          {/* Step */}
          <span className="text-sm font-semibold text-blue-400">
            {step}
          </span>

          {/* Title */}
          <h3 className="mt-2 flex h-[60px] items-center justify-center text-xl font-bold text-white">
            {title}
          </h3>

        </div>


        {/* BACK */}
        <div className="mt-8 absolute inset-0 flex h-full w-full flex-col items-center rounded-3xl p-7 text-center [backface-visibility:hidden] [transform:rotateY(180deg)]">

          <div className=" flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 ring-1 ring-white/10">
            {icon}
          </div>

          {/* Step */}
          <span className="mt-6 h-5 text-sm font-semibold text-blue-400">
            {step}
          </span>

          {/* Title */}
          <h3 className="mt-2 flex h-[60px] w-full items-center justify-center text-xl font-bold text-white">
            {title}
          </h3>

          {/* Description */}
          <p className=" flex h-[72px] w-full items-center justify-center text-sm leading-6 text-slate-400">
            {description}
          </p>

        </div>

      </div>
    </div>
  );
};

export default ProcessCards;
