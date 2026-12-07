import React, { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";


const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const googelInitialize = () => {
    const initializeGoogle = () => {
      if (!window.google) {
        console.log("Google Identity Services not loaded");
        return;
      }
      window.google.accounts.id.initialize({
        client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
        callback: (response) =>
    handleGoogleLogin(response.credential),
      });
      window.google.accounts.id.renderButton(
        document.getElementById("google-button"),
        {
          theme: "filled_black",
          size: "large",
          width: 300,
          text: "continue_with",
          shape: "rectangular",
        },
      );
    };
    initializeGoogle();
  }

  const handleGoogleLogin = async (credential) => {
    try {
      const response = await fetch("http://localhost:3001/auth/google", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          credential,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.msg || "Google login failed");
        return;
      }
      
      console.log(data);
      if(response.status==200){
        navigate("/dashboard")
      }
      
    } catch (error) {
      console.log("Google login error:", error);
      setError("Something went wrong");
    }
  };

  const getUser = async () => {
    try {
      const response = await fetch("http://localhost:3001/auth/me", {
        method: "GET",
        credentials: "include",
      });

      if (!response.ok) {
        setUser(null);
        return;
      }

      const data = await response.json();

      setUser(data.user);
    } catch (error) {
      console.log("Error fetching user:", error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  const logout = async () => {
  try {
    const response = await fetch(
      "http://localhost:3001/auth/logout",
      {
        method: "POST",
        credentials: "include",
      }
    );

    if (response.ok) {
      setUser(null);
      console.log("Logout successful");
      
    }
  } catch (error) {
    console.log("Logout error:", error);
  }
};

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        loading,
        logout,
        handleGoogleLogin,
        googelInitialize,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
