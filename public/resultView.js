const success = document.querySelector("#success");
const fail = document.querySelector("#fail");

const resetResult = () => {
  fail.textContent = "";
  success.textContent = "";
};

const successResult = (data) => {
  success.textContent = "圖片處理成功";
  console.log(data);
};

const failResult = (error) => {
  fail.textContent = `圖片處理失敗：${error.message}`;
};

export { resetResult, successResult, failResult };
