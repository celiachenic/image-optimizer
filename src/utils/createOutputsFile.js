import fs from "node:fs";
const createOutputsFile = () => {
  fs.mkdirSync("./outputs", { recursive: true });
};

export default createOutputsFile;
