import { app } from "./app.js";
const PORT = Number(process.env.PORT) || 3000;
const BASE_URL = process.env.BASE_URL?.trim()
if (!BASE_URL) {
  throw new Error("缺少 BASE_URL，請在 .env 設定，例如 http://127.0.0.1:3000");
}
app.listen(PORT, () => {
  console.log(`server is running on PORT ${PORT}.`);
});
