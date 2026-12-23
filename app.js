const $ = (id) => document.getElementById(id);
const client = $("client"),
  protocol = $("protocol"),
  model = $("model");
const example = document.querySelector('a[href*="/ai-api-code-generator/"]');
function refresh(event) {
  const option = client.selectedOptions[0];
  if (!event || event.target === client) {
    protocol.replaceChildren(
      ...option.dataset.protocols
        .split("|")
        .map((name) => new Option(name, name)),
    );
    if (!event && location.hash.length < 64) {
      const choice = new URLSearchParams(location.hash.slice(1));
      const selected = choice.get("protocol");
      if (
        choice.size === 1 &&
        option.dataset.protocols.split("|").includes(selected)
      )
        protocol.value = selected;
    }
  }
  if (!event || [client, protocol].includes(event.target)) {
    // LobeHub 2.3.11 routes the GPT-5.2+ IDs in this snapshot to Responses.
    const ids = catalog.models[protocol.value].filter(
      (id) => client.value !== "lobechat" || !id.startsWith("gpt-"),
    );
    const preferred =
      protocol.value === "Messages"
        ? "claude-sonnet-5-6"
        : protocol.value === "Responses"
          ? "gpt-6.3-astra"
          : "deepseek-v4.1-flash";
    model.replaceChildren(
      ...ids.map((id) => new Option(id, id, false, id === preferred)),
    );
  }
  const windows = $("system").value === "Windows";
  const path = windows
    ? option.dataset.path.replace("~", "%USERPROFILE%").replaceAll("/", "\\")
    : option.dataset.path;
  $("where").textContent =
    $("system").value +
    " · " +
    path +
    (["claude-code", "codex-cli", "opencode"].includes(client.value)
      ? "。更改环境变量后请从对应终端重新启动。"
      : ["dify", "n8n", "lobechat"].includes(client.value)
        ? "。连接由服务端发起，操作系统指管理端。"
        : "。只在受信任的本机客户端中填写凭据。");
  $("endpoint").textContent =
    "POST " +
    catalog.paths[protocol.value] +
    " · " +
    catalog.snapshot +
    " 快照";
  $("copy").textContent = "复制配置";
  if (example) example.hash = "";
  try {
    $("result").textContent = recipe(client.value, model.value, protocol.value);
    if (example) {
      example.hash = new URLSearchParams({
        protocol: protocol.value,
        model: model.value,
      }).toString();
      example.textContent = `生成 ${protocol.value} 示例`;
    }
    $("copy").disabled = $("save").disabled = false;
  } catch (error) {
    $("result").textContent = error.message;
    $("copy").disabled = $("save").disabled = true;
  }
}
$("settings").oninput = refresh;
$("settings").onsubmit = (e) => e.preventDefault();
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("result").textContent);
    $("copy").textContent = "已复制";
  } catch {
    const range = document.createRange();
    range.selectNodeContents($("result"));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    $("copy").textContent = "已选中，请手动复制";
  }
};
$("save").onclick = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([$("result").textContent], { type: "text/plain" }),
  );
  a.download = client.value + "-example.txt";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
};
refresh();
