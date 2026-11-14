const checkSavedPercent = (originalSize, outputSize) => {
  return (((originalSize - outputSize) / originalSize) * 100).toFixed(2);
};

export default checkSavedPercent;
