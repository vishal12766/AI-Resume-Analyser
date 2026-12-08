import mongoose from "mongoose";

const resumeAnalysisSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "UserModel",
    required: true,
  },

  resumeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "ResumeModel",
    required: true,
  },

  targetRole: {
    type: String,
    required: true,
  },

  score: {
    type: Number,
    default: 0,
  },

  strengths: {
    type: [String],
    default: [],
  },

  missingSkills: {
    type: [String],
    default: [],
  },

  suggestions: {
    type: [String],
    default: [],
  },

  skillProgress: {
    overallPercentage: {
      type: Number,
      default: 0,
    },

    existingSkills: {
      type: [String],
      default: [],
    },

    missingSkills: {
      type: [String],
      default: [],
    },

    skillBreakdown: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
  },

  jobMatch: {
    averageMatch: {
      type: Number,
      default: null,
    },

    bestMatch: {
      type: Number,
      default: null,
    },

    jobCount: {
      type: Number,
      default: 0,
    },

    role: {
      type: String,
      default: "",
    },

    updatedAt: {
      type: Date,
      default: null,
    },
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const ResumeAnalysisModel = new mongoose.model(
  "ResumeAnalysisModel",
  resumeAnalysisSchema,
  "resumeAnalyses"
);

export default ResumeAnalysisModel;
