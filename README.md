# AI 编程助手 · 配置指南

[English](README.en.md)

为 Claude Code、Codex 和 OpenCode 生成模型接入配置，检查协议与路径，附最小验证流程。

[打开工具](https://modb-api.github.io/ai-coding-api-guide/) · [模型选型手册](https://github.com/Modb-API/ai-model-guide) · [ModbAPI 模型与价格](https://modbapi.com/zh/?utm_source=github&utm_medium=referral&utm_campaign=ai-coding-api-guide&utm_content=readme)

下载仓库后直接打开 `index.html` 即可离线使用。全部计算在浏览器本地完成，支持复制或下载结果。无需安装依赖，页面不收集密钥。

### 1. 确认协议

Claude Code 使用 Messages，基础地址不带 /v1。Codex 使用 Responses，OpenCode 示例使用 Chat Completions，两者基础地址均带一层 /v1。

### 2. 合并配置

在本机设置 MODB_API_KEY。Claude Code 在当前终端启动；Codex 把顶层字段放在首个 TOML 表之前；OpenCode 将配置合入 opencode.json。先备份已有配置，避免出现同名项。

### 3. 验证最小会话

重启客户端，先问“仅回复 OK”，再在空白项目中试一次只读目录列表。遇到 404 核对路径是否重复 /v1；若聊天成功但工具不可用，再核对工具调用支持。

生成配置不会联网。运行客户端时会向所选服务发送上下文并可能计费。

## 资料与适用范围

[命令行接入](https://help.modbapi.com/integrations/cli/) · [OpenCode 接入](https://help.modbapi.com/integrations/third-party/opencode/)

模型与协议按 2026-12-13 的公开目录整理，实际权限以当前分组为准。反馈问题时请附上输入条件和预期结果，移除个人数据与密钥。

## 如何判断配置真正生效？

先核对客户端报告的模型 ID，再用一个有明确失败用例的小任务检查结果和改动范围。

[Codex Auto Review 和 Kimi Code：如何验收审查意见？](https://modb-api.github.io/ai-model-guide/guide-code-review.html) · [codex-auto-review](https://modb-api.github.io/ai-model-guide/codex-auto-review.html) · [kimi-k2.7-code](https://modb-api.github.io/ai-model-guide/kimi-k2.7-code.html) · [模型 JSON 输出检查器 · JSON Output Checker](https://modb-api.github.io/llm-json-checker/) · [SSE 流式响应解析器 · LLM Stream Viewer](https://modb-api.github.io/llm-sse-viewer/)
