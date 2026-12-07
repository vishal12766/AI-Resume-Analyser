import express from "express";

import upload from "../middlewares/uploadMiddleware.js";
import authMiddleware from "../middlewares/authMiddleware.js";

import {
  uploadResume,
  analyzeResume,
  getLatestAnalysis,
  getLatestResume,
} from "../controllers/resumeController.js";

const router = express.Router();

// Upload resume
router.post("/upload", authMiddleware, upload.single("resume"), uploadResume);

// Analyze resume
router.post("/analyze", authMiddleware, analyzeResume);

// Get latest resume analysis router.get( "/analysis/latest", authMiddleware, getLatestAnalysis );
router.get("/analysis/latest", authMiddleware, getLatestAnalysis);

router.get("/latest", authMiddleware, getLatestResume);

export default router;
