import UserModel from "../models/User.js";
import { hashPassword, verifyPassword } from "../utils/password.js";

// ==========================================
// GET PROFILE
// ==========================================

export const getProfile = async (req, res) => {
  try {
    const user = await UserModel.findById(req.user.id).select("-Password");

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    return res.status(200).json({ user });
  } catch (error) {
    console.log("Get profile error:", error);

    return res.status(500).json({
      msg: "Failed to get profile",
      error: error.message,
    });
  }
};

// ==========================================
// UPDATE PROFILE
// ==========================================

export const updateProfile = async (req, res) => {
  try {
    const { Name, Role } = req.body;

    if (!Name || !Role) {
      return res.status(400).json({
        msg: "Name and Role are required",
      });
    }

    const user = await UserModel.findByIdAndUpdate(
      req.user.id,
      { Name, Role },
      { new: true },
    ).select("-Password");

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    return res.status(200).json({
      msg: "Profile updated successfully",
      user,
    });
  } catch (error) {
    console.log("Update profile error:", error);

    return res.status(500).json({
      msg: "Failed to update profile",
      error: error.message,
    });
  }
};

// ==========================================
// CHANGE PASSWORD
// ==========================================

export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        msg: "Current and new password are required",
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        msg: "New password must be at least 6 characters",
      });
    }

    const user = await UserModel.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    // Google-only accounts have no password set
    if (!user.Password) {
      return res.status(400).json({
        msg: "This account uses Google login and has no password",
      });
    }

    if (!verifyPassword(currentPassword, user.Password)) {
      return res.status(400).json({
        msg: "Current password is incorrect",
      });
    }

    user.Password = hashPassword(newPassword);
    await user.save();

    return res.status(200).json({
      msg: "Password changed successfully",
    });
  } catch (error) {
    console.log("Change password error:", error);

    return res.status(500).json({
      msg: "Failed to change password",
      error: error.message,
    });
  }
};
