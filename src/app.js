import dotenv from "dotenv";
dotenv.config();
import path from "node:path";
import express from "express";
import { router as imageRoutes } from "./routes/imageRoutes.js";
import errorHandler from "./middlewares/errorHandler.js";
import createOutputsFile from "./utils/createOutputsFile.js";
createOutputsFile();
export const app = express();

app.use(express.static(path.join(process.cwd(), "public")));

app.get("/health", (req, res) => {
  return res.status(200).json({
    status: "ok",
    service: "image-optimizer",
  });
});

app.use("/images", imageRoutes);
app.use(errorHandler);
app.use((req, res) => {
  return res.status(404).json({
    status: "error",
    message: "無此路由",
  });
});
