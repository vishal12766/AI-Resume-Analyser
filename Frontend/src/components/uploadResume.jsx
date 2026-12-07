import React, { useRef } from "react";

const UploadResume = ({
  file,
  resumeId,
  targetRole,
  setTargetRole,
  loading,
  analyzing,
  onFileSelect,
  onAnalyze,
  fileName
}) => {
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    if (selectedFile) {
      onFileSelect(selectedFile);
    }
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-xl">

      {/* Heading */}
      <div className="mb-6">
        <p className="text-sm font-semibold text-blue-400">
          Resume Analyzer
        </p>

        <h2 className="mt-1 text-2xl font-bold text-white">
          Upload your resume
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          Upload your PDF resume and let AI analyze it for your target role.
        </p>
      </div>

      {/* Upload Area */}
      <div
        onClick={() => fileInputRef.current.click()}
        className="cursor-pointer rounded-2xl border border-dashed border-white/20 bg-black/20 p-8 text-center transition hover:border-blue-500/50 hover:bg-blue-500/[0.05]"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10">
          <i className="fa-solid fa-cloud-arrow-up text-xl text-blue-400"></i>
        </div>

        <h3 className="mt-4 font-semibold text-white">
          {file ? file.name : fileName ? fileName : "Upload your resume"}
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          PDF only • Maximum 5 MB
        </p>

        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,application/pdf"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {/* Upload Status */}
      {loading && (
        <p className="mt-4 text-sm text-blue-400">
          Uploading resume...
        </p>
      )}

      {resumeId && !loading && (
        <p className="mt-4 text-sm text-emerald-400">
          ✓ Resume uploaded successfully
        </p>
      )}

      {/* Target Role */}
      <div className="mt-6">
        <label className="text-sm font-medium text-slate-300">
          Target Role
        </label>

        <input
          type="text"
          list="roles"
          value={targetRole}
          onChange={(e) => setTargetRole(e.target.value)}
          placeholder="Select or type your target role"
          className="mt-2 w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-white outline-none transition focus:border-blue-500"
        />

        <datalist id="roles">
          <option value="Frontend Developer" />
          <option value="Full Stack Developer" />
          <option value="Backend Developer" />
          <option value="Software Engineer" />
          <option value="Data Scientist" />
          <option value="ML Engineer" />
          <option value="AI Engineer" />
          <option value="UI/UX Designer" />
          <option value="Cyber Security Engineer" />
        </datalist>
      </div>

      {/* Analyze Button */}
      <button
        onClick={onAnalyze}
        disabled={!resumeId || analyzing}
        className="mt-6 w-full rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {analyzing ? (
          <>
            <i className="fa-solid fa-spinner fa-spin mr-2"></i>
            AI is analyzing...
          </>
        ) : (
          <>
            <i className="fa-solid fa-wand-magic-sparkles mr-2"></i>
            Analyze Resume
          </>
        )}
      </button>

    </div>
  );
};

export default UploadResume;
