import express from "express";

import authMiddleware from "../middlewares/authMiddleware.js";
import { searchJobs, matchJobs } from "../controllers/JobController.js";

const router = express.Router();

// Search jobs
router.get("/search", authMiddleware, searchJobs);

// Match jobs against the user's resume
router.post("/match", authMiddleware, matchJobs);

export default router;
