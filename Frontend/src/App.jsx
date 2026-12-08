import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import Dashboard from "./pages/Dashboard";
import ResumeAnalysisPage from "./pages/ResumeAnalysisPage";
import JobDetailsPage from "./pages/JobDetailsPage";
import SkillsCareerRoadmapPage from "./pages/SkillsCareerRoadmapPage";
import SettingPage from "./pages/SettingPage";
import ProfilePage from "./pages/ProfilePage";
import AIAssistancePage from "./pages/AIAssistancePage";
import DashboardLayout from "./components/DashboardLayout";
function App() {
  return (
    <Routes>

      {/* Public Routes */} 
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} /> {/* Dashboard Layout */}
      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/resume" element={<ResumeAnalysisPage />} />
        <Route path="/jobs" element={<JobDetailsPage />} />
        <Route path="/roadmap" element={<SkillsCareerRoadmapPage />} />
        <Route path="/settings" element={<SettingPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/assistance" element={<AIAssistancePage />} />
      </Route>
    </Routes>
  );
}
export default App;
