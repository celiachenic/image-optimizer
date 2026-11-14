import sharp from "sharp";
import path from "path";
import generateUuid from "../utils/generateUuid.js";

const processImage = async (inputBuffer, quality, maxWidth) => {
  const uuid = generateUuid();
  const info = await sharp(inputBuffer)
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality })
    .toFile(path.join("./outputs", `${uuid}.webp`));
  return { uuid, info };
};

export default processImage;
