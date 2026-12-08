import express from "express";

import authMiddleware from "../middlewares/authMiddleware.js";
import {
  getProfile,
  updateProfile,
  changePassword,
} from "../controllers/userController.js";

const router = express.Router();

// Current user profile
router.get("/me", authMiddleware, getProfile);

// Update profile
router.patch("/me", authMiddleware, updateProfile);

// Change password
router.post("/change-password", authMiddleware, changePassword);

export default router;
