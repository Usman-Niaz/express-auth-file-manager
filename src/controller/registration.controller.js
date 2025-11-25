import dotenv from "dotenv";
dotenv.config();
import { User } from "../model/user.model.js";
import jwt from 'jsonwebtoken'
import bcrypt from "bcrypt";
import { createAccessToken, createRefreshToken } from "../util/token.util.js";
import {
  BadRequest,
  Unauthenticated,
  NotFound,
} from "../util/customError.util.js";
export const registration = async (req, res) => {
  const { name, password, email } = req.body;

  if (!name) throw new BadRequest("Name is required");
  if (!email) throw new BadRequest("Email is required");
  if (!password) throw new BadRequest("Password is required");

  const existingUser = await User.findOne({ email });
  if (existingUser) throw new BadRequest("User already exists with this email");

  const passwordHash = await bcrypt.hash(password, 10);

  const newUser = await User.create({
    name,
    email,
    password: passwordHash,
  });

  res.status(201).json({
    success: true,
    message: "User registered successfully",
    user: {
      name: newUser.name,
      email: newUser.email,
    },
  });
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email) throw new BadRequest("Email is required");
  if (!password) throw new BadRequest("Password is required");

  const user = await User.findOne({ email });
  if (!user) throw new NotFound("User with this email does not exist");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Unauthenticated("Incorrect password");

  const accessToken = createAccessToken(user._id);
  const refreshToken = createRefreshToken(user._id);

  user.refreshToken = refreshToken;
  await user.save();

  res
    .cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      signed: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    })
    .json({
      success: true,
      message: "User Login successfully",
      accessToken,
    });
};
export const refresh=async(req ,res)=>{
  const token=req.signedCookies.refreshToken
 
  if (!token) throw new BadRequest("No refresh token")
  const user=await User.findOne({refreshToken:token})
  if (!user) throw new Unauthenticated("Invalid refresh token")
  const decode=jwt.verify(token,process.env.REFRESH_TOKEN_SECRET)
const accessToken=createAccessToken(decode.userId)
  res.json({ success: true, accessToken });
}
export const logout = async (req, res) => {
  const token = req.signedCookies.refreshToken;

  if (token) {
    await User.findOneAndUpdate({ refreshToken: token }, { refreshToken: null });
  }

  res.clearCookie("refreshToken").json({ message: "Logged out" });
};
