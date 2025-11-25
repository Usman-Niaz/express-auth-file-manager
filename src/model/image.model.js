import mongoose, { Schema, model } from "mongoose";
const imageSchema = new Schema({
  imageUri: {
    type: String,
    required: true,
    trim: true,
  },
  publicId: {
    type: String,
    required: true,
    trim: true,
  },
  user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:true
  }
});
export const Image = model("Image", imageSchema);