import { getUser } from "../utils/authToken.js";


const authMiddleware = (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({ msg: "Please login first" });
    }
    const user = getUser(token);
    if (!user) {
      return res.status(401).json({ msg: "Invalid token" });
    }
    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ msg: "Unauthorized" });
  }
};
export default authMiddleware;
