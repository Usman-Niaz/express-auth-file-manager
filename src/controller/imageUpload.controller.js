import { Image } from "../model/image.model.js";
import {
  uploadCloudinary,
  deleteCloudinary,
} from "../util/multerFileUpload.util.js";
import { BadRequest, NotFound } from "../util/customError.util.js";
export const handleUpload = async (req, res) => {
  if (!req.file) throw new BadRequest("File is required");
  const filePath = req.file.path;
  const { url, publicId } = await uploadCloudinary(filePath);
  await Image.create({
    imageUri: url,
    publicId: publicId,
    user: req.user.id,
  });
  return res.status(200).json({
    success: true,
    message: "File uploaded and saved to DB successfully",
    imageUri: url,
    publicId: publicId,
  });
};
export const handleDelete = async (req, res) => {
  const { publicId } = req.body;

  if (!publicId) {
    throw new BadRequest("publicId is required");
  }
  const image = await Image.findOne({ publicId });
  if (!image) {
    throw new NotFound("Image not found in database");
  }
  if (image.user.toString() !== req.user.id)
    return res.status(403).json({ message: "Not allowed" });
  const result = await deleteCloudinary(publicId);

  if (result.result !== "ok" && result.result !== "not found") {
    throw new BadRequest("Failed to delete from Cloudinary");
  }
  await Image.deleteOne({ publicId });
  return res.status(200).json({
    success: true,
    message: "Image deleted successfully",
    deletedPublicId: publicId,
  });
};
export const getAllFiles = async (req, res) => {
  const files = await Image.find({ user: req.user.id });

  if (files.length === 0) throw new NotFound("No Image is Found");

  res.json({
    success: true,
    files,
  });
};
 