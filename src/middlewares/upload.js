import multer from "multer";
import checkFileExtension from "../utils/checkImageFileExtension.js";
import checkMimeType from "../utils/checkImageMimeType.js";

function fileFilter(req, file, cb) {
  if (!checkFileExtension(file.originalname) || !checkMimeType(file.mimetype)) {
    return cb(new Error("檔案類型不符"));
  }
  cb(null, true);
}
const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});

export default upload;
