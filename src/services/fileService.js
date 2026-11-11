import sharp from "sharp";
import path from 'path'

const processImage = async (inputBuffer, quality, maxWidth) => {
  const output = await sharp(inputBuffer)
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality })
    .toFile(path.join('./outputs', 'output.webp'));
  return output;
};

export default processImage;
