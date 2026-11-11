import multer from "multer";
const errorHandler = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(413).json({
        status: "error",
        message: "圖片超過 5 MiB",
      });
    }
  }

  return res.status(err.statusCode || 500).json({
    status: "error",
    message: err.message,
  });
};

export default errorHandler;
