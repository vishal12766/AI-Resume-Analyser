import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/authContext";

const API = "http://localhost:3001";

const ProfilePage = () => {
  const { user: authUser, setUser } = useAuth();

  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadProfile = async () => {
    try {
      const response = await fetch(`${API}/user/me`, {
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.msg || "Failed to load profile.");
        return;
      }

      setName(data.user.Name || "");
      setRole(data.user.Role || "");
      setEmail(data.user.Email || "");
    } catch (err) {
      console.log("Load profile error:", err);
      setError("Something went wrong while loading your profile.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!name.trim() || !role.trim()) {
      setError("Name and Role are required.");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(`${API}/user/me`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ Name: name, Role: role }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.msg || "Failed to update profile.");
        return;
      }

      setMessage("Profile updated successfully.");
      setUser({ ...authUser, Name: data.user.Name, Role: data.user.Role });
    } catch (err) {
      console.log("Update profile error:", err);
      setError("Something went wrong while saving your profile.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p className="text-slate-400 max-w-3xl mx-auto px-6 lg:px-10 py-10">Loading...</p>;
  }

  return (
    <div className="max-w-3xl mx-auto px-6 lg:px-10 py-10">
      {/* Header */}
      <section className="mb-8">
        <p className="text-purple-400 text-xs font-semibold uppercase tracking-wider">
          Profile
        </p>

        <h1 className="text-4xl font-bold mt-1">Your Profile</h1>

        <p className="text-slate-400 mt-2">
          Keep your personal details up to date.
        </p>
      </section>

      {/* Identity card */}
      <section className="rounded-3xl border border-white/10 bg-white/[0.05] p-8 backdrop-blur-xl mb-6 flex items-center gap-5">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold text-2xl">
          {name ? name.charAt(0).toUpperCase() : "?"}
        </div>

        <div>
          <p className="text-lg font-semibold">{name || "Your Name"}</p>
          <p className="text-sm text-slate-400">{role || "Your Role"}</p>
          {email && <p className="text-xs text-slate-500 mt-1">{email}</p>}
        </div>
      </section>

      {/* Form */}
      <form
        onSubmit={handleSave}
        className="rounded-3xl border border-white/10 bg-white/[0.05] p-8 backdrop-blur-xl space-y-5"
      >
        <div>
          <label className="text-xs text-slate-400">Full Name</label>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white outline-none focus:border-purple-400/50"
          />
        </div>

        <div>
          <label className="text-xs text-slate-400">Target Role</label>

          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="e.g. Frontend Developer"
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white outline-none focus:border-purple-400/50"
          />
        </div>

        <div>
          <label className="text-xs text-slate-400">Email</label>

          <input
            type="text"
            value={email}
            disabled
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-2.5 text-sm text-slate-500 outline-none cursor-not-allowed"
          />
        </div>

        {error && (
          <p className="text-sm text-amber-300">{error}</p>
        )}

        {message && (
          <p className="text-sm text-emerald-400">{message}</p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-sm font-semibold hover:opacity-90 transition disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
};

export default ProfilePage;
