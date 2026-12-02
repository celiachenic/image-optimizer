const success = document.querySelector("#success");
const fail = document.querySelector("#fail");

const resetResult = () => {
  fail.textContent = "";
  success.textContent = "";
};

const successResult = (data) => {
  success.textContent = "圖片處理成功";
  const list = document.createElement("ul");
  success.appendChild(list);
  const dataTitles = [
    { title: "id", frontendTitle: "圖片 ID" },
    { title: "originalSize", frontendTitle: "原始檔案大小" },
    { title: "outputSize", frontendTitle: "新檔案大小" },
    { title: "savedPercent", frontendTitle: "壓縮比例" },
    { title: "downloadUrl", frontendTitle: "下載" },
    { title: "previewUrl", frontendTitle: "預覽" },
  ];
  for (const item of dataTitles) {
    const { title } = item;
    const li = document.createElement("li");
    if (title === "id") {
      li.textContent = `${item.frontendTitle}：${data[item.title]}`;
    } else if (title === "downloadUrl" || title === "previewUrl") {
      const a = document.createElement("a");
      a.textContent = item.frontendTitle;
      a.setAttribute("href", data[item.title]);
      if (title === "previewUrl") {
        a.setAttribute("target", "_blank");
      }
      li.appendChild(a);
    } else if (title === "originalSize" || title === "outputSize") {
      li.textContent = `${item.frontendTitle}：${data[item.title]} Bytes`;
    } else if (title === "savedPercent") {
      li.textContent = `${item.frontendTitle}：${data[item.title]} %`;
    }
    list.appendChild(li);
  }
};

const failResult = (error) => {
  fail.textContent = `圖片處理失敗：${error.message}`;
};

export { resetResult, successResult, failResult };
