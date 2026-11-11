import createError from "../utils/createError.js";
import processImage from "../services/fileService.js";
const imageController = async (req, res, next) => {
  const file = req.file;
  if (!file) {
    return next(createError(400, "未上傳圖片"));
  }
  const { quality: inputQuality = "80", maxWidth: inputMaxWidth = "1200" } =
    req.body;
  if (typeof inputQuality !== "string") {
    return next(createError(400, "quality 必須為 1-100 的整數"));
  }
  const quality = Number(inputQuality);
  if (!Number.isInteger(quality) || quality < 1 || quality > 100) {
    return next(createError(400, "quality 必須為 1-100 的整數"));
  }

  if (typeof inputMaxWidth !== "string") {
    return next(createError(400, "maxWidth 必須為 1-10000 的整數"));
  }
  const maxWidth = Number(inputMaxWidth);

  if (!Number.isInteger(maxWidth) || maxWidth < 1 || maxWidth > 10000) {
    return next(createError(400, "maxWidth 必須為 1-10000 的整數"));
  }

  try {
    const info = await processImage(req.file.buffer, quality, maxWidth);
    console.log(info);
    return res.status(201).json({
      status: "success",
      data: {
        id: "",
        originalSize: "",
        outputSize: info.size,
        savedPercent: "",
        previewUrl: "",
        downloadUrl: "",
      },
    });
  } catch (error) {
    return next(createError(500, "系統錯誤"));
  }
};
export default imageController;
