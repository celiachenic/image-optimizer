import express from "express";
export const router = express.Router();

router.post("/", (req, res) => {
  return res.status(201).json({
    status: "success",
  });
});
