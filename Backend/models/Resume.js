import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "UserModel",
    required: true,
  },

  fileName: {
    type: String,
    required: true,
  },

  filePath: {
    type: String,
    required: true,
  },

  extractedText: {
    type: String,
    default: "",
  },

  uploadedAt: {
    type: Date,
    default: Date.now,
  },
});

const ResumeModel = mongoose.model("ResumeModel", resumeSchema, "resumes");

export default ResumeModel;
