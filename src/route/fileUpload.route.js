import express from "express";
import { upload } from "../middleware/multer.middleware.js";
import { handleUpload ,handleDelete,getAllFiles} from "../controller/imageUpload.controller.js";
import { authMiddleware } from "../middleware/auth.moddleware.js";
import { asyncWrapper } from "../middleware/asyncWrapper.midleware.js";
const router = express.Router();
router.post(
  "/upload-file",
  authMiddleware,
  upload.single("file"),
  asyncWrapper(handleUpload)
);
router.post(
  "/delete-file",
  authMiddleware,
  asyncWrapper(handleDelete)
);
router.get(
  "/get-file",
  authMiddleware,
  asyncWrapper(getAllFiles)
);
export default router;
