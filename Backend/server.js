import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import { connectMongoDb } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import cookieParser from "cookie-parser";
import resumeRoutes from "./routes/resumeRoutes.js";
import roadmapRoutes from "./routes/roadmapRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();

connectMongoDb(process.env.MONGO_URL)
  .then(() => {
    console.log("Connected to:", mongoose.connection.name);
  })
  .catch((err) => {
    console.log(err);
  });

// Allow the deployed frontend (and local dev) to call this API with cookies
const allowedOrigin = (process.env.FRONTEND_URL || "http://localhost:5173").replace(
  /\/$/,
  ""
);

app.use(
  cors({
    origin: allowedOrigin,
    credentials: true,
  }),
);

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ msg: "Hello World" });
});
app.use(cookieParser());

app.use("/auth", authRoutes);

app.use("/resume", resumeRoutes);

app.use("/roadmap", roadmapRoutes);

app.use("/ai", aiRoutes);

app.use("/jobs", jobRoutes);

app.use("/user", userRoutes);

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
