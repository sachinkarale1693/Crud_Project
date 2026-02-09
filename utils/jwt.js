import jwt from "jsonwebtoken";
export const generateToken = (payload) =>
  jwt.sign(payload, "SECRET_KEY", { expiresIn: "1h" });
