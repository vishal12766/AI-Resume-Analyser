import React, { useState,useEffect } from 'react'
import Logo from '../components/logo'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../contexts/authContext'
import { API } from '../config'





const SignupPage = () => {
  const [Name, setName] = useState("")
  const [Email, setEmail] = useState("")
  const [Role, setRole] = useState("")
  const [Password, setPassword] = useState("")
  const [error, setError] = useState("")
  const {handleGoogleLogin, googelInitialize, getUser} = useAuth();
  const navigate = useNavigate();

  const handleSignup = async (e) =>{
    e.preventDefault();
    const response =await fetch(`${API}/auth/signup`,{
      method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify(
          {Name,Email,Role,Password}
        ),
    }
      
    )
    const data=await response.json()
    if (!response.ok) {
      setError(data.msg);
      return;
    }

    await getUser();
    navigate("/dashboard")
    
  }

  useEffect(() => {
      googelInitialize();
    }, []);
  
  return (
    <div className=" h-screen items-center justify-end flex bg-[url('/ai-career-copilot.png')] bg-cover ">
      <div className="absolute top-12 left-16 z-20 text-3xl">
        <Logo color="text-white"/>
      </div>
      <main  className="page-section max-w-md mr-52  px-6 py-12 w-full  ">
    <div className="border-2 border-purple-500 shadow-2xl  shadow-purple-900 rounded-2xl p-8 space-y-6">
      <div className="text-center space-y-2">
        
        <h2 className="text-2xl font-bold text-white">Create Account</h2>
        <p className="text-xs text-slate-400">Start your AI-guided career journey for free</p>
      </div>

      <div className="flex items-center justify-center ">
            <div className="flex items-center justify-center">
              <div id="google-button"></div>
            </div>
          </div>

      {error && (
        <p className="text-red-500 text-sm text-center">{error}</p>
      )}

      <form onSubmit={handleSignup}  className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
          <input onChange={(e)=>{setName(e.target.value)}} type="text" required placeholder="John Doe" className="w-full bg-cardDark border border-cardBorder rounded-xl px-4 py-2.5 text-xs text-black placeholder-slate-500 focus:outline-none focus:border-purple-500 transition"/>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">Email Address</label>
          <input onChange={(e)=>{setEmail(e.target.value)}} type="email" required placeholder="you@example.com" className="w-full bg-cardDark border border-cardBorder rounded-xl px-4 py-2.5 text-xs text-black placeholder-slate-500 focus:outline-none focus:border-purple-500 transition"/>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">Target Role</label>
          <select onChange={(e)=>{setRole(e.target.value)}} className="w-full bg-cardDark border border-cardBorder rounded-xl px-3 py-2.5 text-xs text-slate-500 focus:outline-none focus:border-purple-500 transition">
            <option>Frontend Developer</option>
            <option>Data Scientist</option>
            <option>Product Manager</option>
            <option>Backend Engineer</option>
            <option>UI/UX Designer</option>
            <option>Cyber Security</option>
            <option>Full Stack Developer</option>
            <option>other</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">Create Password</label>
          <input onChange={(e)=>{setPassword(e.target.value)}} type="password" required placeholder="••••••••" className="w-full bg-cardDark border border-cardBorder rounded-xl px-4 py-2.5 text-xs text-black placeholder-slate-500 focus:outline-none focus:border-purple-500 transition"/>
        </div>

        <button type="submit" className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold text-xs shadow-lg shadow-purple-600/25 transition">
          Create Free Account
        </button>
      </form>

      <p className="text-center text-xs text-slate-400">
        Already have an account? 
        <a href='/login' className="text-purple-400 font-semibold hover:underline ml-1">Log in</a>
      </p>
    </div>
  </main>  
    </div>
  )
}

export default SignupPage