import React from "react";
import Logo from "./logo";

const navbar = () => {
  return (
    <div className="flex items-center justify-center gap-36">
      <div className="flex text-white gap-10 justify-center items-center ">
        <Logo />
        <a
          className="ml-14 flex justify-center gap-2 items-center shadow-xl text-lg bg-black backdrop-blur-md lg:font-semibold isolation-auto border-gray-50 before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full before:-left-full before:hover:left-0 before:rounded-full before:bg-gradient-to-r from-[#10002B] to-[#7B2CBF] hover:text-gray-50 before:-z-10 before:aspect-square before:hover:scale-150 before:hover:duration-700 relative px-4 h-10 overflow-hidden  rounded-full group"
          href="/features"
        >
          Features
        </a>
        <a
          className="flex justify-center gap-2 items-center shadow-xl text-lg bg-black backdrop-blur-md lg:font-semibold isolation-auto border-gray-50 before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full before:-left-full before:hover:left-0 before:rounded-full before:bg-gradient-to-r from-[#10002B] to-[#7B2CBF] hover:text-gray-50 before:-z-10 before:aspect-square before:hover:scale-150 before:hover:duration-700 relative px-4 h-10 overflow-hidden  rounded-full group"
          href="/features"
        >
          How It Works
        </a>
        <a
          className="flex justify-center gap-2 items-center shadow-xl text-lg bg-black backdrop-blur-md lg:font-semibold isolation-auto border-gray-50 before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full before:-left-full before:hover:left-0 before:rounded-full before:bg-gradient-to-r from-[#10002B] to-[#7B2CBF] hover:text-gray-50 before:-z-10 before:aspect-square before:hover:scale-150 before:hover:duration-700 relative px-4 h-10 overflow-hidden  rounded-full group"
          href="/features"
        >
          About
        </a>
        <a
          className="flex justify-center gap-2 items-center shadow-xl text-lg bg-black backdrop-blur-md lg:font-semibold isolation-auto border-gray-50 before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full before:-left-full before:hover:left-0 before:rounded-full before:bg-gradient-to-r from-[#10002B] to-[#7B2CBF] hover:text-gray-50 before:-z-10 before:aspect-square before:hover:scale-150 before:hover:duration-700 relative px-4 h-10 overflow-hidden  rounded-full group"
          href="/features"
        >
          Pricing
        </a>
      </div>
      <div className="flex gap-6">
        <a
          className="text-[#ffffff99] font-semibold hover:text-white"
          href="/login"
        >
          Log in
        </a>
        <div>
          <a
            className="text-[#ffffff99] font-semibold py-2 px-3 rounded-lg bg-white text-black hover:bg-gray-400"
            href="/signup"
          >
            Sign up
          </a>
        </div>
      </div>
    </div>
  );
};

export default navbar;
