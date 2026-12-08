const form = document.querySelector("form");
import { uploadImage } from "./api.js";
import {
  resetResult,
  successResult,
  failResult,
  showProcessingMessage,
} from "./resultView.js";

let controller;

form.addEventListener("submit", async (event) => {
  const currentController = new AbortController();
  try {
    event.preventDefault();
    resetResult();
    if (controller) {
      // controller 不為 null 就取消之前的請求
      controller.abort();
    }
    controller = currentController;
    showProcessingMessage();
    const response = await uploadImage(form, currentController.signal);
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "上傳失敗");
    }
    successResult(result.data);
  } catch (error) {
    if (controller === currentController) {
      failResult(error);
    }
  } finally {
    if (controller === currentController) {
      controller = null;
    }
  }
});
