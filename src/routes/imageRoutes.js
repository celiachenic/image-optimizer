import express from "express";
export const router = express.Router();
import upload from "../middlewares/upload.js";
import imageController from "../controllers/imageController.js";

router.post("/", upload.single("image"), imageController);
