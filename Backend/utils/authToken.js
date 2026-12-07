import jwt from "jsonwebtoken";
const secretKey = "Vishal@aicareercopilot";


const setUser = (user) => {
  return jwt.sign(
    { id: user._id, name: user.Name, email: user.Email, role: user.Role },
    secretKey,
  );
};


const getUser = (token) => {
  if (!token) return null;
  return jwt.verify(token, secretKey);
};
export { setUser, getUser };
