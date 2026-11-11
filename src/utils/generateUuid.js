import { randomUUID } from "crypto";

const generateUuid= () => {
  const uuid = randomUUID();
  return uuid;
};

export default generateUuid;
