  import express from "express";
  import cors from "cors";
  import mongoose from "mongoose";
  import { connectMongoDb } from "./config/db.js";
  import authRoutes from "./routes/authRoutes.js"
  import cookieParser from "cookie-parser";
  import resumeRoutes from "./routes/resumeRoutes.js";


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

  app.use(cookieParser()); 
   
  app.use("/auth",authRoutes)

  app.use("/resume", resumeRoutes);

  app.listen(3001, () => {
    console.log("Server is running on http://localhost:3001");
  });
