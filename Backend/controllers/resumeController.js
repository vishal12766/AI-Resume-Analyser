import fs from "fs";
import { PDFParse } from "pdf-parse";

import ResumeModel from "../models/Resume.js";
import ResumeAnalysisModel from "../models/ResumeAnalysis.js";
import { analyzeResumeWithAI } from "../utils/aiAnalyzer.js";
import { createRoadmapFromAI } from "./roadmapController.js";

// ===============================
// Analyze Resume
// ===============================

export const analyzeResume = async (req, res) => {
  try {
    const { resumeId, targetRole } = req.body;

    // Check required fields
    if (!resumeId || !targetRole) {
      return res.status(400).json({
        msg: "resumeId and targetRole are required",
      });
    }

    // Find resume
    const resume = await ResumeModel.findOne({
      _id: resumeId,
      userId: req.user.id,
    });

    if (!resume) {
      return res.status(404).json({
        msg: "Resume not found",
      });
    }

    // Make sure extracted text exists
    if (!resume.extractedText) {
      return res.status(400).json({
        msg: "No text found in this resume",
      });
    }

    console.log("Analyzing resume for:", targetRole);

    // Send resume text to AI
    console.log("Calling AI...");
    const aiResult = await analyzeResumeWithAI(
      resume.extractedText,
      targetRole,
    );

    console.log("AI Result:", aiResult);
    console.log("SKILL PROGRESS:", aiResult?.skillProgress);

    // Save analysis in MongoDB
    const analysis = await ResumeAnalysisModel.create({
      userId: req.user.id,
      resumeId: resume._id,
      targetRole,
      score: aiResult.score,
      strengths: aiResult.strengths,
      missingSkills: aiResult.missingSkills,
      suggestions: aiResult.suggestions,
      skillProgress: aiResult.skillProgress,
    });

    // Save the AI generated learning roadmap
    await createRoadmapFromAI({
      userId: req.user.id,
      resumeId: resume._id,
      targetRole,
      roadmap: aiResult.roadmap,
      weeklyPlan: aiResult.weeklyPlan,
    });

    return res.status(201).json({
      msg: "Resume analyzed successfully",
      analysis,
    });
  } catch (error) {
    console.log("Resume analysis error:", error);

    return res.status(500).json({
      msg: "Resume analysis failed",
      error: error.message,
    });
  }
};

// ===============================
// Upload Resume
// ===============================

export const uploadResume = async (req, res) => {
  let parser;
  try {
    if (!req.file) {
      return res.status(400).json({
        msg: "Please upload a resume",
      });
    }

    console.log("Uploaded file:", req.file);

    // Read uploaded PDF
    const dataBuffer = await fs.promises.readFile(req.file.path);

    // Extract text from PDF
    parser = new PDFParse({
      data: dataBuffer,
    });

    const data = await parser.getText();

    console.log("Extracted text:", data.text);

    // Save resume information + extracted text
    const resume = await ResumeModel.create({
      userId: req.user.id,
      fileName: req.file.originalname,
      filePath: req.file.path,
      extractedText: data.text,
    });

    return res.status(201).json({
      msg: "Resume uploaded and text extracted successfully",
      resume,
    });
  } catch (error) {
    console.log("Resume upload error:", error);

    return res.status(500).json({
      msg: "Resume upload failed",
      error: error.message,
    });
  } finally {
    // Destroy parser
    if (parser) {
      await parser.destroy();
    }
  }
};


export const getLatestResume = async (req, res) => {
  try {
    const resume = await ResumeModel.findOne({
      userId: req.user.id,
    }).sort({
      uploadedAt: -1,
    });

    if (!resume) {
      return res.status(404).json({
        msg: "No resume found",
      });
    }

    return res.status(200).json({
      resume,
    });
  } catch (error) {
    console.log("Get latest resume error:", error);

    return res.status(500).json({
      msg: "Failed to get latest resume",
      error: error.message,
    });
  }
};


export const getLatestAnalysis = async (req, res) => {
  try {
    const analysis = await ResumeAnalysisModel.findOne({
      userId: req.user.id,
    })
      .populate("resumeId")
      .sort({
        createdAt: -1,
      });

    if (!analysis) {
      return res.status(404).json({
        msg: "No resume analysis found",
      });
    }

    return res.status(200).json({
      analysis,
    });
  } catch (error) {
    console.log("Get latest analysis error:", error);

    return res.status(500).json({
      msg: "Failed to get resume analysis",
      error: error.message,
    });
  }
};
