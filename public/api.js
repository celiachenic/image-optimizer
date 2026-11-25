const uploadImage = (form) => {
  return fetch("/images", {
    method: "POST",
    body: new FormData(form),
  });

};

export { uploadImage };
