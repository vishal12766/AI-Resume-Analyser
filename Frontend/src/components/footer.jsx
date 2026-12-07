import React from "react";

const footer = () => {
  return (
    <div>
      <section className="max-w-7xl mx-auto px-6 py-10 my-6 border-y border-white/5">

          <div>
            <p className="text-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">
              Trusted by professionals who landed jobs at
            </p>
          </div>

          {/* icon section */}
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-32 opacity-70 grayscale hover:grayscale-0 transition-all duration-300">
            <div className="flex items-center space-x-2 text-slate-300 font-bold text-lg">
              <i className="fa-brands fa-google text-blue-400 w-5 h-5"></i>{" "}
              <span>Google</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-300 font-bold text-lg">
              <i className="fa-brands fa-meta text-blue-500"></i> <span>Meta</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-300 font-bold text-lg">
              <i className="fa-brands fa-amazon text-orange-400"></i>{" "}
              <span>Amazon</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-300 font-bold text-lg">
              <i className="fa-brands fa-windows text-emerald-400"></i>{" "}
              <span>Microsoft</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-300 font-bold text-lg">
              <i className="fa-brands fa-apple text-red-400"></i>
              <span>Apple</span>
            </div>
          </div>


            {/* live data */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="glass-card rounded-xl p-5 text-center border border-white/5">
              <div className="text-3xl font-extrabold text-white gradient-text">
                25,000+
              </div>
              <div className="text-xs font-medium text-slate-400 mt-1">
                Resumes Analyzed This Month
              </div>
            </div>
            <div className="glass-card rounded-xl p-5 text-center border border-white/5">
              <div className="text-3xl font-extrabold text-white gradient-text">
                85%
              </div>
              <div className="text-xs font-medium text-slate-400 mt-1">
                Higher Interview Invitation Rate
              </div>
            </div>
            <div className="glass-card rounded-xl p-5 text-center border border-white/5">
              <div className="text-3xl font-extrabold text-white gradient-text">
                3.2x
              </div>
              <div className="text-xs font-medium text-slate-400 mt-1">
                Faster Job Offer Placement
              </div>
            </div>
          </div>


      </section>
    </div>
  );
};

export default footer;
