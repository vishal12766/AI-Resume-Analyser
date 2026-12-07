import React, { useEffect, useState } from "react";
import Logo from "../components/logo";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/authContext";


const LoginPage = () => {
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const {handleGoogleLogin, googelInitialize} =useAuth();

  const navigate = useNavigate();


  const handleLogin = async (e) => {
    e.preventDefault();
    const response = await fetch("http://localhost:3001/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ Email, Password }),
    });
    const data = await response.json();

    if (!response.ok) {
      setError(data.msg);
      return;
    }
    console.log(data);
    if(response.status==200){
      navigate("/dashboard")
    }
  };

  useEffect(() => {
    googelInitialize();
  }, []);

  return (
    <div className=" h-screen items-center justify-end flex bg-[url('/ai-career-copilot.png')] bg-cover ">
      <div href="/" className="absolute top-12 left-16 z-20 text-3xl">
        <Logo color="text-white" />
      </div>

      <main className="page-section max-w-md mr-52  px-6 py-12 w-full  ">
        <div className="border-2 border-purple-500 shadow-2xl  shadow-purple-900 rounded-2xl p-8 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-white">Welcome Back</h2>
            <p className="text-xs text-slate-400">
              Log in to access your AI career workspace
            </p>
          </div>

          <div className="flex items-center justify-center ">
            <div className="flex items-center justify-center">
              <div id="google-button"></div>
            </div>
          </div>

          <div className="relative flex items-center justify-center my-4">
            <div className="border-t border-white/10 w-full"></div>
            <span className="bg-cardDark px-3 text-[10px] text-slate-500 uppercase font-medium absolute">
              or continue with email
            </span>
          </div>

          {error && (
            <p className="text-red-600 text-[20px] text-center mt-2">{error}</p>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Email Address
              </label>
              <input
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
                type="email"
                required
                placeholder="you@example.com"
                className="w-full border  rounded-xl px-4 py-2.5 text-xs text-black placeholder-slate-500 focus:outline-none focus:border-purple-500 transition"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-medium text-slate-300">
                  Password
                </label>
                <a
                  href="#"
                  className="text-[11px] text-purple-400 hover:underline"
                >
                  Forgot password?
                </a>
              </div>
              <input
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
                type="password"
                required
                placeholder="••••••••"
                className="w-full bg-cardDark border border-cardBorder rounded-xl px-4 py-2.5 text-xs text-black placeholder-slate-500 focus:outline-none focus:border-purple-500 transition"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold text-xs shadow-lg shadow-purple-600/25 transition"
            >
              Log In
            </button>
          </form>

          <p className="text-center text-xs text-slate-400">
            Don't have an account?
            <a
              href="/signup"
              className="text-purple-400 font-semibold hover:underline ml-1"
            >
              Sign up
            </a>
          </p>
        </div>
      </main>
    </div>
  );
};

export default LoginPage;
