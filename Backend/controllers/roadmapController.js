import RoadmapModel from "../models/roadmap.js";

const STAGES = ["beginner", "intermediate", "advanced"];

// ===============================
// CREATE ROADMAP FROM AI RESULT
// ===============================

export const createRoadmapFromAI = async ({
  userId,
  resumeId,
  targetRole,
  roadmap,
  weeklyPlan,
}) => {
  if (!roadmap) return null;

  return RoadmapModel.create({
    userId,
    resumeId,
    targetRole,
    totalEstimatedHours: roadmap.totalEstimatedHours || 0,
    beginner: roadmap.beginner || [],
    intermediate: roadmap.intermediate || [],
    advanced: roadmap.advanced || [],
    weeklyPlan: weeklyPlan || [],
  });
};

// ===============================
// GET LATEST ROADMAP
// ===============================

export const getLatestRoadmap = async (req, res) => {
  try {
    const roadmap = await RoadmapModel.findOne({
      userId: req.user.id,
    }).sort({ createdAt: -1 });

    if (!roadmap) {
      return res.status(404).json({
        msg: "No roadmap found",
      });
    }

    return res.status(200).json({ roadmap });
  } catch (error) {
    console.log("Get latest roadmap error:", error);

    return res.status(500).json({
      msg: "Failed to get roadmap",
      error: error.message,
    });
  }
};

// ===============================
// TOGGLE TASK COMPLETION
// ===============================

export const toggleTask = async (req, res) => {
  try {
    const { taskId } = req.params;

    const roadmap = await RoadmapModel.findOne({
      userId: req.user.id,
    }).sort({ createdAt: -1 });

    if (!roadmap) {
      return res.status(404).json({
        msg: "No roadmap found",
      });
    }

    const stages = ["beginner", "intermediate", "advanced"];

    let task = null;

    for (const stage of stages) {
      const found = roadmap[stage].find((t) => t.taskId === taskId);

      if (found) {
        found.completed = !found.completed;
        task = found;
        break;
      }
    }

    if (!task) {
      return res.status(404).json({
        msg: "Task not found",
      });
    }

    await roadmap.save();

    return res.status(200).json({
      msg: "Task updated",
      taskId: task.taskId,
      completed: task.completed,
    });
  } catch (error) {
    console.log("Toggle task error:", error);

    return res.status(500).json({
      msg: "Failed to update task",
      error: error.message,
    });
  }
};

// ===============================
// ADD CUSTOM TASK
// ===============================

export const addTask = async (req, res) => {
  try {
    const { stage, title, description, relatedSkill, estimatedHours } =
      req.body;

    if (!STAGES.includes(stage)) {
      return res.status(400).json({
        msg: "Invalid stage",
      });
    }

    if (!title || !title.trim()) {
      return res.status(400).json({
        msg: "Task title is required",
      });
    }

    const roadmap = await RoadmapModel.findOne({
      userId: req.user.id,
    }).sort({ createdAt: -1 });

    if (!roadmap) {
      return res.status(404).json({
        msg: "No roadmap found",
      });
    }

    const task = {
      taskId: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title: title.trim(),
      description: description || "",
      relatedSkill: relatedSkill || "",
      difficulty: "custom",
      estimatedHours: Number(estimatedHours) || 0,
      resources: [],
      practicalAssignment: "",
      completionCriteria: "",
      completed: false,
    };

    roadmap[stage].push(task);

    await roadmap.save();

    return res.status(201).json({
      msg: "Task added",
      task,
    });
  } catch (error) {
    console.log("Add task error:", error);

    return res.status(500).json({
      msg: "Failed to add task",
      error: error.message,
    });
  }
};

// ===============================
// TOGGLE WHOLE STAGE
// ===============================

export const toggleStage = async (req, res) => {
  try {
    const { stage } = req.params;

    let { completed } = req.body;

    if (!STAGES.includes(stage)) {
      return res.status(400).json({
        msg: "Invalid stage",
      });
    }

    const roadmap = await RoadmapModel.findOne({
      userId: req.user.id,
    }).sort({ createdAt: -1 });

    if (!roadmap) {
      return res.status(404).json({
        msg: "No roadmap found",
      });
    }

    const tasks = roadmap[stage];

    // No explicit target given: toggle based on the current state
    if (typeof completed !== "boolean") {
      completed = tasks.length === 0 ? false : !tasks.every((t) => t.completed);
    }

    tasks.forEach((task) => {
      task.completed = completed;
    });

    await roadmap.save();

    return res.status(200).json({
      msg: "Stage updated",
      stage,
      completed,
    });
  } catch (error) {
    console.log("Toggle stage error:", error);

    return res.status(500).json({
      msg: "Failed to update stage",
      error: error.message,
    });
  }
};
