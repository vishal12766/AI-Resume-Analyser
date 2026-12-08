import React, { createContext, useContext, useState } from "react";
import { useResume } from "./resumeContext";

const API = "http://localhost:3001";

const JobsContext = createContext();

export const JobsProvider = ({ children }) => {
  const { getLatestAnalysis } = useResume();

  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [matched, setMatched] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  const runSearch = async (mode) => {
    setLoading(true);
    setError("");
    setSearched(true);

    try {
      let response;

      if (mode === "match") {
        response = await fetch(`${API}/jobs/match`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ query, location }),
        });
      } else {
        const params = new URLSearchParams();
        if (query) params.set("query", query);
        if (location) params.set("location", location);

        response = await fetch(`${API}/jobs/search?${params.toString()}`, {
          credentials: "include",
        });
      }

      const data = await response.json();

      if (!response.ok) {
        setError(data.msg || "Something went wrong.");
        setJobs([]);
        return;
      }

      setJobs(data.jobs || []);
      setMatched(mode === "match");

      // Refresh the shared analysis so the dashboard reflects the new match score
      if (mode === "match") {
        getLatestAnalysis();
      }
    } catch (err) {
      console.log("Job search error:", err);
      setError("Something went wrong while fetching jobs.");
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <JobsContext.Provider
      value={{
        query,
        setQuery,
        location,
        setLocation,
        jobs,
        loading,
        matched,
        error,
        searched,
        runSearch,
      }}
    >
      {children}
    </JobsContext.Provider>
  );
};

export const useJobs = () => {
  return useContext(JobsContext);
};
