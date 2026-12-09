import { getUser, setUser } from "../utils/authToken.js";
import UserModel from "../models/User.js";
import { OAuth2Client } from "google-auth-library";
import { configDotenv } from "dotenv";
import { hashPassword, verifyPassword } from "../utils/password.js";

configDotenv();

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// Cross-site cookies (Vercel frontend -> Render backend) require
// SameSite=None + Secure. Locally over http we fall back to lax.
// We treat the app as production when NODE_ENV is production OR the
// configured frontend is served over https (Render doesn't always set
// NODE_ENV, so this keeps deployed cookies correct).
const isProd =
  process.env.NODE_ENV === "production" ||
  (process.env.FRONTEND_URL || "").startsWith("https");

// ==========================================
// GOOGLE LOGIN
// ==========================================


export const googleLogin = async (req, res) => {
  try {
    const { credential } = req.body;

    if (!credential) {
      return res.status(400).json({
        msg: "Google credential is missing",
      });
    }

    // Verify Google token
    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    const { email, name, email_verified } = payload;

    if (!email || !email_verified) {
      return res.status(401).json({
        msg: "Google email is not verified",
      });
    }

    // Find existing user
    let user = await UserModel.findOne({
      Email: email.toLowerCase(),
    });

    // Create new user
    if (!user) {
      user = await UserModel.create({
        Name: name,
        Email: email.toLowerCase(),
        Role: "Software Engineer",
      });
    }

    // Generate JWT
    const token = setUser(user);

    // Set cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? "none" : "lax",
      maxAge: 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      msg: "Google login successful",
      user: {
        Name: user.Name,
        Email: user.Email,
        Role: user.Role,
      },
    });

  } catch (error) {
    console.log("Google Login Error:", error);

    return res.status(500).json({
      msg: "Google authentication failed",
    });
  }
};

  

// ==========================================
// SIGNUP
// ==========================================

export const signup = async (req, res) => {
  try {
    const { Email, Name, Role, Password } = req.body;

    const existingUser = await UserModel.findOne({ Email });

    if (!existingUser) {
      const user = await UserModel.create({
        Email,
        Name,
        Role,
        Password: Password ? hashPassword(Password) : undefined,
      });

      const token = setUser(user);

      res.cookie("token", token, {
        httpOnly: true,
        secure: isProd,
        sameSite: isProd ? "none" : "lax",
        maxAge: 1 * 24 * 60 * 60 * 1000,
      });

      return res.status(201).json({
        msg: "Signup Successful",
      });
    } else {
      return res.status(400).json({
        msg: "User already exists",
      });
    }
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      msg: "Something went wrong with signup",
      err: error.message,
    });
  }
};

// ==========================================
// LOGIN
// ==========================================

export const login = async (req, res) => {
  try {
    const { Email, Password } = req.body;

    const user = await UserModel.findOne({ Email });

    if (!user) {
      return res.status(400).json({
        msg: "User not found",
      });
    }

    if (!verifyPassword(Password, user.Password)) {
      return res.status(400).json({
        msg: "Incorrect password",
      });
    }

    const token = setUser(user);

    res.cookie("token", token, {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? "none" : "lax",
      maxAge: 1 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      msg: "Login successful",
      token,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      msg: "Login problem",
      err: error.message,
    });
  }
};

// ==========================================
// GET CURRENT USER
// ==========================================

export const me = async (req, res) => {
  try {
    const user = await UserModel.findById(req.user.id).select("-Password");

    if (!user) {
      return res.status(404).json({
        msg: "User not found",
      });
    }

    return res.status(200).json({
      user,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      msg: "Something went wrong",
    });
  }
};

// ==========================================
// LOGOUT
// ==========================================

export const logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    path: "/",
  });

  return res.status(200).json({
    msg: "Logout successful",
  });
};
