const form = document.querySelector("form");
import { uploadImage } from "./api.js";
import { resetResult, successResult, failResult } from "./resultView.js";

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  resetResult();
  try {
    const response = await uploadImage(form);
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "上傳失敗");
    }
    successResult(result.data);
  } catch (error) {
    failResult(error.message);
  } 
});
