const regex = /^\d+$/;

const checkInputQuality = (inputQuality) => {
  if (typeof inputQuality !== "string" || !regex.test(inputQuality)) {
    return null;
  }

  const quality = Number(inputQuality);

  if (
    !Number.isInteger(quality) ||
    quality < 1 ||
    quality > 100
  ) {
    return null;
  }

  return quality;
};

const checkInputMaxWidth = (inputMaxWidth) => {
  if (typeof inputMaxWidth !== "string" || !regex.test(inputMaxWidth))
    return null;

  const maxWidth = Number(inputMaxWidth);
  
  if (
    !Number.isInteger(maxWidth) ||
    maxWidth < 1 ||
    maxWidth > 10000
  )
    return null;
  return maxWidth;
};

export { checkInputQuality, checkInputMaxWidth };
