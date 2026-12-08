import express from "express";

import authMiddleware from "../middlewares/authMiddleware.js";
import {
  getLatestRoadmap,
  toggleTask,
  addTask,
  toggleStage,
} from "../controllers/roadmapController.js";

const router = express.Router();

// Get latest roadmap
router.get("/latest", authMiddleware, getLatestRoadmap);

// Add a custom task to a stage
router.post("/task", authMiddleware, addTask);

// Toggle a roadmap task completion
router.patch("/task/:taskId", authMiddleware, toggleTask);

// Mark/unmark a whole stage
router.patch("/stage/:stage", authMiddleware, toggleStage);

export default router;
