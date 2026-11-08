import path from "path";

const allowedExtensions = ["jpeg", "jpg", "png", "webp"];

const checkFileExtension = (fileName) => {
  if (typeof fileName !== "string") return false;
  const ext = path.extname(fileName); //ex. '.jpg' 
  const fileType = ext.slice(1).toLowerCase();
  return allowedExtensions.includes(fileType);
};
export default checkFileExtension;
