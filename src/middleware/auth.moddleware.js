import dotenv from "dotenv";
dotenv.config();
import jwt from "jsonwebtoken";
import { BadRequest,Unauthenticated } from "../util/customError.util.js";
export const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")){
    throw new BadRequest("No token provided");
  }
  const token = authHeader.split(" ")[1];
  try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: decoded.userId };
    next();
  } catch (error) {
    throw new Unauthenticated("Invalid or expired token");
  }
};
