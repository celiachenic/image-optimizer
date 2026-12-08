import createError from "../utils/createError.js";
import processImage from "../services/imageService.js";
import {
  checkInputQuality,
  checkInputMaxWidth,
} from "../utils/parseImageOptions.js";
import checkSavedPercent from "../utils/checkSavedPercent.js";
import uuidValidator from "../utils/validateUuid.js";
import checkFileExists from "../utils/checkFileExists.js";

import "dotenv/config";
const { BASE_URL } = process.env;
import path from "node:path";
const rootDir = process.cwd();

const optimizeImage = async (req, res, next) => {
  const file = req.file;
  if (!file) {
    return next(createError(400, "未上傳圖片"));
  }
  const { quality: inputQuality = "80", maxWidth: inputMaxWidth = "1200" } =
    req.body;

  const quality = checkInputQuality(inputQuality);
  const maxWidth = checkInputMaxWidth(inputMaxWidth);
  if (quality === null) {
    return next(createError(400, "quality 必須為 1-100 的整數"));
  }
  if (maxWidth === null) {
    return next(createError(400, "maxWidth 必須為 1-10000 的整數"));
  }

  try {
    const { uuid: id, info } = await processImage(
      file.buffer,
      quality,
      maxWidth,
    );
    const savedPercent = checkSavedPercent(file.size, info.size);
    return res.status(201).json({
      status: "success",
      data: {
        id,
        originalSize: file.size,
        outputSize: info.size,
        savedPercent,
        previewUrl: `${BASE_URL}/images/${id}`,
        downloadUrl: `${BASE_URL}/images/${id}/download`,
      },
    });
  } catch (error) {
    return next(createError(400, "圖片無法讀取或格式無效"));
  }
};

const previewImage = async (req, res, next) => {
  const { id } = req.params;
  if (!uuidValidator(id)) {
    return next(createError(400, "圖片 ID 格式錯誤"));
  }
  if (!(await checkFileExists(id))) {
    return next(createError(404, "圖片不存在或已過期"));
  }
  res.sendFile(path.join(rootDir, "outputs", `${id}.webp`), (error) => {
    if (error) {
      return next(createError(500, "系統錯誤"));
    } else return;
  });
};
const downloadImage = async (req, res, next) => {
  const { id } = req.params;
  if (!uuidValidator(id)) {
    return next(createError(400, "圖片 ID 格式錯誤"));
  }
  if (!(await checkFileExists(id))) {
    return next(createError(404, "圖片不存在或已過期"));
  }
  res.download(path.join(rootDir, "outputs", `${id}.webp`), (error) => {
    if (error) {
      return next(createError(500, "系統錯誤"));
    } else return;
  });
};
export { optimizeImage, previewImage, downloadImage };
