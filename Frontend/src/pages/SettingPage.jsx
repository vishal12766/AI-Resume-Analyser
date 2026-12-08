import React, { useState } from "react";
import { Link } from "react-router-dom";

const API = "http://localhost:3001";

const SettingPage = () => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (newPassword.length < 6) {
      setError("New password must be at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("New passwords do not match.");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(`${API}/user/change-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ currentPassword, newPassword }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.msg || "Failed to change password.");
        return;
      }

      setMessage("Password changed successfully.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      console.log("Change password error:", err);
      setError("Something went wrong while changing your password.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-6 lg:px-10 py-10">
      {/* Header */}
      <section className="mb-8">
        <p className="text-purple-400 text-xs font-semibold uppercase tracking-wider">
          Settings
        </p>

        <h1 className="text-4xl font-bold mt-1">Account Settings</h1>

        <p className="text-slate-400 mt-2">
          Manage your account security and preferences.
        </p>
      </section>

      {/* Profile shortcut */}
      <section className="rounded-3xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-xl mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold">Personal Details</p>
          <p className="text-xs text-slate-400 mt-1">
            Update your name and target role.
          </p>
        </div>

        <Link
          to="/profile"
          className="shrink-0 px-4 py-2 rounded-xl bg-white/10 border border-white/10 text-xs font-semibold hover:bg-white/20 transition"
        >
          Edit Profile
        </Link>
      </section>

      {/* Change password */}
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-white/10 bg-white/[0.05] p-8 backdrop-blur-xl space-y-5"
      >
        <h2 className="text-lg font-semibold">Change Password</h2>

        <div>
          <label className="text-xs text-slate-400">Current Password</label>

          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white outline-none focus:border-purple-400/50"
          />
        </div>

        <div>
          <label className="text-xs text-slate-400">New Password</label>

          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white outline-none focus:border-purple-400/50"
          />
        </div>

        <div>
          <label className="text-xs text-slate-400">Confirm New Password</label>

          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white outline-none focus:border-purple-400/50"
          />
        </div>

        {error && <p className="text-sm text-amber-300">{error}</p>}

        {message && <p className="text-sm text-emerald-400">{message}</p>}

        <button
          type="submit"
          disabled={saving}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-sm font-semibold hover:opacity-90 transition disabled:opacity-50"
        >
          {saving ? "Updating..." : "Update Password"}
        </button>
      </form>
    </div>
  );
};

export default SettingPage;
