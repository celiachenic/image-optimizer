const uploadImage = (form, signal) => {
  const formData = new FormData(form);
  // 整理 quality、maxWidth：去除頭尾空白，並從 FormData 移除空值欄位。
  // 未傳送的欄位在後端讀取時為 undefined，因此會套用後端的預設值。
  for (const field of ["quality", "maxWidth"]) {
    const value = formData.get(field);
    if (typeof value !== "string") continue;
    const cleanedValue = value.trim();

    if (cleanedValue === "") {
      formData.delete(field);
    } else {
      formData.set(field, cleanedValue);
    }
  }
  return fetch("/images", {
    method: "POST",
    body: formData,
    signal,
  });
};

export { uploadImage };
