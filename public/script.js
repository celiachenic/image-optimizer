const form = document.querySelector("form");
const uploadButton = document.querySelector("#uploadButton");
const qualityInput = document.querySelector("#quality");
const maxWidthInput = document.querySelector("#maxWidth");
const resultArea = document.querySelector("#resultArea");
const success = document.querySelector("#success");
const fail = document.querySelector("#fail");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  fail.textContent = "";
  success.textContent = "";
  try {
    const response = await fetch("/images", {
      method: "POST",
      body: new FormData(form),
    });
    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.message || "上傳失敗");
    }

    success.textContent = "圖片處理成功";
    console.log(result);
  } catch (error) {
    fail.textContent = `圖片處理失敗：${error.message}`;
  }
});
