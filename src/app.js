import express from 'express'
import cookieParser from "cookie-parser";
import { errorHandler } from './middleware/errorHandler.middleware.js'
import authRoutes from "./route/auth.route.js";
import fileUpload from "./route/fileUpload.route.js";
const app=express()
app.use(express.json());
app.use(cookieParser(process.env.COOKIE_SECRET));
app.use("/api/v1", authRoutes);
app.use("/api/v1", fileUpload);
app.use(errorHandler)
export {app}
