  import "dotenv/config";
  import express from "express";
  import cors from "cors";
  import mongoose from "mongoose";
  import { connectMongoDb } from "./config/db.js";
  import authRoutes from "./routes/authRoutes.js"
  import cookieParser from "cookie-parser";
  import resumeRoutes from "./routes/resumeRoutes.js";
  import roadmapRoutes from "./routes/roadmapRoutes.js";
  import aiRoutes from "./routes/aiRoutes.js";
  import jobRoutes from "./routes/jobRoutes.js";
  import userRoutes from "./routes/userRoutes.js";


  const app = express();
  
  connectMongoDb("mongodb://localhost:27017/AICareerData")
    .then(() => {
      console.log("Connected to:", mongoose.connection.name);
    })
    .catch((err) => {
      console.log(err);
    });


  app.use(
    cors({
      origin: "http://localhost:5173",
      credentials: true,
    }),
  );

  app.use(express.json());

  app.get("/", (req, res) => {
    res.json({ msg: "Hello World" })
  });
  app.use(cookieParser());

  app.use("/auth",authRoutes)

  app.use("/resume", resumeRoutes);

  app.use("/roadmap", roadmapRoutes);

  app.use("/ai", aiRoutes);

  app.use("/jobs", jobRoutes);

  app.use("/user", userRoutes);

  app.listen(3001, () => {
    console.log("Server is running on http://localhost:3001");
  });
