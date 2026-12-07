import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const ResumeContext = createContext();

export const ResumeProvider = ({ children }) => {
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("");

  const [resumeId, setResumeId] = useState(null);

  const [targetRole, setTargetRole] = useState(
    "Frontend Developer"
  );

  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);

  const [analysis, setAnalysis] = useState(null);

  const [restoring, setRestoring] = useState(true);

  // --------------------------------
  // RESTORE DATA AFTER PAGE REFRESH
  // --------------------------------

  useEffect(() => {
    const restoreResumeData = async () => {
      try {
        // Get latest resume
        const resumeResponse = await fetch(
          "http://localhost:3001/resume/latest",
          {
            method: "GET",
            credentials: "include",
          }
        );

        const resumeData = await resumeResponse.json();

        if (resumeResponse.ok && resumeData.resume) {
          setResumeId(resumeData.resume._id);
          setFileName(resumeData.resume.fileName);
        }

        // Get latest analysis
        const analysisResponse = await fetch(
          "http://localhost:3001/resume/analysis/latest",
          {
            method: "GET",
            credentials: "include",
          }
        );

        const analysisData = await analysisResponse.json();

        if (
          analysisResponse.ok &&
          analysisData.analysis
        ) {
          setAnalysis(analysisData.analysis);

          setTargetRole(
            analysisData.analysis.targetRole
          );

          // Make sure resume ID is restored
          if (analysisData.analysis.resumeId) {
            const restoredResumeId =
              typeof analysisData.analysis.resumeId ===
              "object"
                ? analysisData.analysis.resumeId._id
                : analysisData.analysis.resumeId;

            setResumeId(restoredResumeId);

            // If populated resume exists
            if (
              typeof analysisData.analysis.resumeId ===
                "object" &&
              analysisData.analysis.resumeId.fileName
            ) {
              setFileName(
                analysisData.analysis.resumeId.fileName
              );
            }
          }
        }
      } catch (error) {
        console.log(
          "Restore resume data error:",
          error
        );
      } finally {
        setRestoring(false);
      }
    };

    restoreResumeData();
  }, []);

  // --------------------------------
  // UPLOAD RESUME
  // --------------------------------

  const handleFileSelect = async (selectedFile) => {
    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      alert("Please select a PDF file.");
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      alert("File size must be less than 5 MB.");
      return;
    }

    setFile(selectedFile);
    setFileName(selectedFile.name);

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("resume", selectedFile);

      const response = await fetch(
        "http://localhost:3001/resume/upload",
        {
          method: "POST",
          credentials: "include",
          body: formData,
        }
      );

      const data = await response.json();

      console.log("Upload response:", data);

      if (!response.ok) {
        alert(data.msg || "Upload failed.");
        return;
      }

      setResumeId(data.resume._id);

      // New resume = old analysis is no longer valid
      setAnalysis(null);

      alert("Resume uploaded successfully!");
    } catch (error) {
      console.log("Upload error:", error);

      alert(
        "Something went wrong while uploading."
      );
    } finally {
      setLoading(false);
    }
  };

  // --------------------------------
  // ANALYZE RESUME
  // --------------------------------

  const handleAnalyze = async () => {
    console.log("HANDLE ANALYZE CLICKED");
    if (!resumeId) {
      alert("Please upload your resume first.");
      return null;
    }

    if (!targetRole.trim()) {
      alert("Please select or enter your target role.");
      return null;
    }

    try {
      setAnalyzing(true);

      const response = await fetch(
        "http://localhost:3001/resume/analyze",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            resumeId,
            targetRole,
          }),
        }
      );

      const data = await response.json();

      console.log(
        "Analysis response:",
        data
      );

      if (!response.ok) {
        alert(
          data.msg || "Analysis failed."
        );

        return null;
      }

      setAnalysis(data.analysis);

      return data.analysis;
    } catch (error) {
      console.log(
        "Analysis error:",
        error
      );

      alert(
        "Something went wrong while analyzing."
      );

      return null;
    } finally {
      setAnalyzing(false);
    }
  };

  // --------------------------------
  // GET LATEST ANALYSIS
  // --------------------------------

  const getLatestAnalysis = async () => {
    try {
      const response = await fetch(
        "http://localhost:3001/resume/analysis/latest",
        {
          method: "GET",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        return null;
      }

      setAnalysis(data.analysis);

      setTargetRole(
        data.analysis.targetRole
      );

      if (data.analysis.resumeId) {
        const id =
          typeof data.analysis.resumeId ===
          "object"
            ? data.analysis.resumeId._id
            : data.analysis.resumeId;

        setResumeId(id);

        if (
          typeof data.analysis.resumeId ===
            "object" &&
          data.analysis.resumeId.fileName
        ) {
          setFileName(
            data.analysis.resumeId.fileName
          );
        }
      }

      return data.analysis;
    } catch (error) {
      console.log(
        "Get latest analysis error:",
        error
      );

      return null;
    }
  };

  return (
    <ResumeContext.Provider
      value={{
        file,
        setFile,

        fileName,
        setFileName,

        resumeId,
        setResumeId,

        targetRole,
        setTargetRole,

        loading,
        analyzing,
        restoring,

        analysis,
        setAnalysis,

        handleFileSelect,
        handleAnalyze,
        getLatestAnalysis,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
};

export const useResume = () => {
  return useContext(ResumeContext);
};
