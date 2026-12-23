// JSON field sheets describe manual UI entries, not importable user profiles.
function recipe(client, model, protocol) {
  if (!catalog.models[protocol]?.includes(model))
    throw Error("目录未同时确认此路径和协议。");
  const host = "https://api.modbapi.com",
    base = host + "/v1",
    placeholder = "<MODB_API_KEY>";
  let fields;
  switch (client) {
    case "claude-code":
      fields = {
        env: { ANTHROPIC_BASE_URL: host, ANTHROPIC_AUTH_TOKEN: placeholder },
        model,
      };
      break;
    case "codex-cli":
      return `model = "${model}"
model_provider = "modbapi"

[model_providers.modbapi]
name = "ModbAPI"
base_url = "${base}"
env_key = "MODB_API_KEY"
wire_api = "responses"`;
    case "opencode":
      fields = {
        $schema: "https://opencode.ai/config.json",
        model: "modbapi/" + model,
        provider: {
          modbapi: {
            npm: "@ai-sdk/openai-compatible",
            name: "ModbAPI",
            options: { baseURL: base, apiKey: "{env:MODB_API_KEY}" },
            models: { [model]: { name: model } },
          },
        },
      };
      break;
    case "cline":
      fields = { baseUrl: base, apiKey: placeholder, modelId: model };
      break;
    case "cherry-studio":
      fields = {
        type: "openai",
        apiHost: host,
        apiKey: placeholder,
        models: [{ id: model, name: model }],
      };
      break;
    case "chatbox":
      fields = {
        apiHost: base,
        apiPath: "/chat/completions",
        apiKey: placeholder,
        model: { modelId: model },
      };
      break;
    case "lobechat":
      return `OPENAI_PROXY_URL=${base}\nOPENAI_MODEL_LIST=${model}\nOPENAI_API_KEY=${placeholder}`;
    case "dify":
      fields = {
        model,
        endpoint_url: base,
        api_key: placeholder,
        mode: "chat",
        api_type: protocol === "Responses" ? "responses" : "chat_completions",
      };
      break;
    case "n8n":
      fields = {
        openAiApi: { url: base, apiKey: placeholder },
        parameters: {
          model: { mode: "id", value: model },
          responsesApiEnabled: protocol === "Responses",
        },
      };
      break;
    case "nextchat":
      fields = {
        useCustomConfig: true,
        openaiUrl: host,
        openaiApiKey: placeholder,
        modelConfig: { model, providerName: "OpenAI" },
      };
      break;
    default:
      throw Error("请先选择客户端。");
  }
  return JSON.stringify(fields, null, 2);
}
