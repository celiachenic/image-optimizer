const allowedMimetype = ["image/jpeg", "image/webp", "image/png"];

const checkMimeType = (mimetype) => {
  if (typeof mimetype !== "string") return false;
  return allowedMimetype.includes(mimetype);
};

export default checkMimeType;
