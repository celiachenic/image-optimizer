import fs from "node:fs/promises";
import path from "node:path";
const rootDir = process.cwd();

const checkFileExists = async (id) => {
  const filePath = path.join(rootDir, "outputs", `${id}.webp`);
  try {
    const stats = await fs.stat(filePath);
    return stats.isFile(); // 確認是檔案而非資料夾
  } catch (error) {
    if (error.code === "ENOENT") {
      return false;
    } else {
      throw error;
    }
  }
};
export default checkFileExists;
