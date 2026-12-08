import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router";
import { AuthProvider } from "./contexts/authContext.jsx";
import { ResumeProvider } from "./contexts/resumeContext.jsx";
import { JobsProvider } from "./contexts/jobsContext.jsx";


createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AuthProvider>
      <ResumeProvider>
        <JobsProvider>
          <App />
        </JobsProvider>
      </ResumeProvider>
    </AuthProvider>
  </BrowserRouter>,
);
