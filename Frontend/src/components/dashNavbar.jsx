import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../components/logo";
import { useAuth } from "../contexts/authContext";

const DashNavbar = () => {
  const { user, loading, logout } = useAuth();
  const navigate=useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login")
  };

  return (
    <div>
      <nav className="relative z-10 h-20 border-b border-white/10 bg-black/20 backdrop-blur-xl flex items-center justify-between px-6 lg:px-10">
        <div className="flex items-center gap-3">
          <Logo />
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm text-slate-400">
          <Link
            to="/dashboard"
            className="focus:text-white hover:text-white transition"
          >
            DashBoard
          </Link>
          <Link
            to="/resume"
            className="focus:text-white hover:text-white transition"
          >
            Resume
          </Link>
          <Link
            to="/jobs"
            className="focus:text-white hover:text-white transition"
          >
            Job Matches
          </Link>
          <Link
            to="/roadmap"
            className="focus:text-white hover:text-white transition"
          >
            Roadmap
          </Link>
          <Link
            to="/assistance"
            className="focus:text-white hover:text-white transition"
          >
            AI Assistant
          </Link>
          <Link
            to="/settings"
            className="focus:text-white hover:text-white transition"
          >
            Settings
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <button className="w-9 h-9 rounded-full bg-white/10 border border-white/10 flex items-center justify-center hover:bg-white/20 transition">
            <i className="fa-regular fa-bell text-sm"></i>
          </button>
          {!loading && user && (
            <div className="hidden sm:flex items-center gap-2">
              <Link
                to="/profile"
                className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold text-sm"
              >
                {user.Name?.charAt(0).toUpperCase()}
              </Link>
              <Link to="/profile" className="hidden lg:block">
                <p className="text-xs font-semibold text-white">{user.Name}</p>
                <p className="text-[10px] text-slate-500"> {user.Role} </p>
              </Link>
              <div className="w-9 h-9 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center hover:bg-white/20 transition">
                <button onClick={handleLogout}>
                  <i className="fa-solid fa-right-from-bracket"></i>
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
};
export default DashNavbar;
