import multer from "multer";
import checkFileExtension from "../utils/checkImageFileExtension.js";
import checkMimeType from "../utils/checkImageMimeType.js";

function fileFilter(req, file, cb) {
  if (!checkFileExtension(file.originalname) || !checkMimeType(file.mimetype)) {
    const error = new Error("不支援此檔案類型")
    error.statusCode = 400;
    return cb(error);
  }
  cb(null, true);
}
const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});

export default upload;
