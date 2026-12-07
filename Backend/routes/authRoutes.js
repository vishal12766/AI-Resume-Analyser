import express from "express";
import mongoose from "mongoose";
import { signup, login , me , googleLogin, logout} from "../controllers/authController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/login", login);

router.post("/signup", signup);

router.post("/google", googleLogin);

router.post("/logout", logout);

router.get("/me",authMiddleware,me)

export default router;
