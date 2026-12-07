import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import DashNavbar from "./dashNavbar";
import { useAuth } from "../contexts/authContext";
import { useEffect } from "react";

const DashboardLayout = () => {
  const { user, loading } = useAuth();
  if (loading) {
    return <p className="text-white">Loading...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-[#070711] text-white">
      {/* Background Glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-150px] left-[20%] w-[400px] h-[400px] bg-blue-600/20 blur-[150px] rounded-full"></div>

        <div className="absolute bottom-[-150px] right-[10%] w-[400px] h-[400px] bg-purple-600/20 blur-[150px] rounded-full"></div>
      </div>

      {/* Navbar */}
      <DashNavbar />

      {/* Page Content */}
      <main className="relative z-10">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
