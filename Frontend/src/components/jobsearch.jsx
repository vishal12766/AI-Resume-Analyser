import React from 'react'

const jobsearch = () => {
  return (
    <div>
        <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center">
                <i className="fa-solid fa-magnifying-glass text-purple-400"></i>
              </div>

              <div>
                <h2 className="font-bold">Find your next opportunity</h2>

                <p className="text-xs text-slate-400 mt-1 mb-6">
                  Discover jobs that match your skills and goals.
                </p>
              </div>
            </div>

            <a href='/jobs' className="mt-6 ml-16 px-5 py-2.5 rounded-xl border border-white/10 bg-white/5 text-sm font-semibold hover:bg-white/10 transition">
              Explore Jobs
              <i className="fa-solid fa-arrow-right ml-2"></i>
            </a>
    </div>
  )
}

export default jobsearch