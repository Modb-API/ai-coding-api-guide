const $ = (id) => document.getElementById(id);
const read = (id) => $(id).value.trim();
const json = (obj) => JSON.stringify(obj, null, 2);
const allowed = (id) => /^[a-zA-Z0-9._-]+$/.test(id);

function build() {
  const key = { "Claude Code": "claude", Codex: "codex", OpenCode: "open" }[read("client")];
  for (const id of ["claude", "codex", "open"]) $(id).parentElement.hidden = id !== key;
  const model = read(key);
  if (!allowed(model)) throw Error("请核对模型名");
  if (key === "claude")
    return `# 仅当前终端有效\nexport ANTHROPIC_BASE_URL=https://api.modbapi.com\nexport ANTHROPIC_AUTH_TOKEN="${"${MODB_API_KEY:?Set MODB_API_KEY}"}"\nclaude --model ${model}`;
  if (key === "codex")
    return `# ~/.codex/config.toml\nmodel = "${model}"\nmodel_provider = "modbapi"\n\n[model_providers.modbapi]\nname = "ModbAPI"\nbase_url = "https://api.modbapi.com/v1"\nenv_key = "MODB_API_KEY"\nwire_api = "responses"`;
  return json({
    $schema: "https://opencode.ai/config.json",
    model: `modbapi/${model}`,
    provider: {
      modbapi: {
        npm: "@ai-sdk/openai-compatible",
        name: "ModbAPI",
        options: { baseURL: "https://api.modbapi.com/v1", apiKey: "{env:MODB_API_KEY}" },
        models: { [model]: { name: model } },
      },
    },
  });
}

function refresh() {
  $("copy").textContent = "复制结果";
  try {
    $("result").textContent = build();
    $("copy").disabled = $("save").disabled = false;
  } catch (e) {
    $("result").textContent = e.message;
    $("copy").disabled = $("save").disabled = true;
  }
}
$("settings").addEventListener("input", refresh);
$("settings").onsubmit = (e) => e.preventDefault();
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("result").textContent);
    $("copy").textContent = "已复制";
  } catch {
    $("copy").textContent = "请手动选中复制";
  }
};
$("save").onclick = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([$("result").textContent], { type: "text/plain" }));
  a.download =
    location.pathname.split("/").filter(Boolean).at(-1)?.replace("index.html", "recipe") + ".txt" ||
    "recipe.txt";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
};
refresh();
