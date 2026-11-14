import express from "express";
export const router = express.Router();
import upload from "../middlewares/upload.js";
import {
  optimizeImage,
  previewImage,
  downloadImage,
} from "../controllers/imageController.js";

router.post("/", upload.single("file"), optimizeImage);
router.get("/:id", previewImage);
router.get("/:id/download", downloadImage);
