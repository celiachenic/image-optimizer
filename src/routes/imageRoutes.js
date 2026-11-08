import express from "express";
export const router = express.Router();
import upload from "../middlewares/upload.js";

router.post("/",upload.single('image'), (req, res) => {
  return res.status(201).json({
    status: "success",
  });
});
