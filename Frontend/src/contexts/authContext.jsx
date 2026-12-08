import React, { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";


const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const googelInitialize = () => {
    let attempts = 0;

    const initializeGoogle = () => {
      if (!window.google) {
        // The Google Identity Services script loads async, so retry briefly
        if (attempts++ < 20) {
          setTimeout(initializeGoogle, 300);
          return;
        }
        console.log("Google Identity Services not loaded");
        return;
      }

      window.google.accounts.id.initialize({
        client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
        callback: (response) =>
          handleGoogleLogin(response.credential),
      });

      const button = document.getElementById("google-button");

      if (!button) return;

      window.google.accounts.id.renderButton(button, {
        theme: "filled_black",
        size: "large",
        width: 300,
        text: "continue_with",
        shape: "rectangular",
      });
    };

    initializeGoogle();
  };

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

      if (data.user) {
        setUser(data.user);
      }

      navigate("/dashboard");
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
        error,
        logout,
        handleGoogleLogin,
        googelInitialize,
        getUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
