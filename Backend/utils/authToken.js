import jwt from "jsonwebtoken";


const setUser = (user) => {
  return jwt.sign(
    { id: user._id, name: user.Name, email: user.Email, role: user.Role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );
};


const getUser = (token) => {
  if (!token) return null;
  return jwt.verify(token, process.env.JWT_SECRET);
};
export { setUser, getUser };
