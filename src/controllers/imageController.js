import createError from "../utils/createError.js";
const imageController = (req, res, next) => {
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

  if (typeof inqutMaxWidth !== "string") {
    return next(createError(400, "maxWidth 必須為 1-10000 的整數"));
  }
  const maxWidth = Number(inputMaxWidth);

  if (!Number.isInteger(maxWidth) || maxWidth < 1 || maxWidth > 1000) {
    return next(createError(400, "maxWidth 必須為 1-10000 的整數"));
  }
  return res.status(201).json({
    status: "success",
  });
};
export default imageController;
