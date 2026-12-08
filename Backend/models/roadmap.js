import mongoose from "mongoose";

const resourceSchema = new mongoose.Schema(
  {
    title: { type: String, default: "" },
    url: { type: String, default: "" },
  },
  { _id: false },
);

const taskSchema = new mongoose.Schema({
  taskId: { type: String, default: "" },
  title: { type: String, default: "" },
  description: { type: String, default: "" },
  relatedSkill: { type: String, default: "" },
  difficulty: { type: String, default: "" },
  estimatedHours: { type: Number, default: 0 },
  resources: { type: [resourceSchema], default: [] },
  practicalAssignment: { type: String, default: "" },
  completionCriteria: { type: String, default: "" },
  completed: { type: Boolean, default: false },
});

const weekSchema = new mongoose.Schema({
  week: { type: Number, default: 0 },
  goals: { type: [String], default: [] },
  tasks: { type: [String], default: [] },
  expectedOutcome: { type: String, default: "" },
});

const roadmapSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "UserModel",
    required: true,
  },

  resumeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "ResumeModel",
  },

  targetRole: {
    type: String,
    required: true,
  },

  totalEstimatedHours: {
    type: Number,
    default: 0,
  },

  beginner: { type: [taskSchema], default: [] },
  intermediate: { type: [taskSchema], default: [] },
  advanced: { type: [taskSchema], default: [] },

  weeklyPlan: { type: [weekSchema], default: [] },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const RoadmapModel = new mongoose.model(
  "RoadmapModel",
  roadmapSchema,
  "roadmaps",
);

export default RoadmapModel;
