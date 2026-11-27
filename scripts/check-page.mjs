import { spawn } from "node:child_process";

const child = spawn(
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  [
    "--headless=new",
    "--remote-debugging-port=9341",
    "--user-data-dir=C:\\Users\\user\\Desktop\\vscode\\pac_minsk\\.chrome-tmp",
    "about:blank",
  ],
  { stdio: "ignore" },
);

await new Promise((resolve) => setTimeout(resolve, 800));
const list = await fetch("http://127.0.0.1:9341/json/list").then((response) => response.json());
const ws = new WebSocket(list[0].webSocketDebuggerUrl);
let id = 0;
const pending = new Map();
const logs = [];
const send = (method, params = {}) => {
  const msgId = ++id;
  ws.send(JSON.stringify({ id: msgId, method, params }));
  return new Promise((resolve) => pending.set(msgId, resolve));
};
ws.addEventListener("message", (event) => {
  const data = JSON.parse(event.data);
  if (data.method === "Runtime.consoleAPICalled" || data.method === "Runtime.exceptionThrown") {
    logs.push(data);
  }
  if (data.id && pending.has(data.id)) {
    pending.get(data.id)(data);
    pending.delete(data.id);
  }
});
await new Promise((resolve) => ws.addEventListener("open", resolve, { once: true }));
await send("Runtime.enable");
await send("Page.enable");
await send("Page.navigate", { url: "http://127.0.0.1:5173/" });
await new Promise((resolve) => setTimeout(resolve, 2500));
const result = await send("Runtime.evaluate", {
  returnByValue: true,
  expression: `({
    text: document.body.innerText.slice(0, 400),
    root: document.getElementById("root")?.innerHTML.slice(0, 200) || "",
    errors: window.__errs || null
  })`,
});
console.log(JSON.stringify(result.result?.result?.value, null, 2));
console.log("LOGS", JSON.stringify(logs, null, 2).slice(0, 3000));
ws.close();
child.kill();
