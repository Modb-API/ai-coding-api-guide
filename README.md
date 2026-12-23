# AI 编程助手 · 配置指南

[English](README.en.md)

为 10 款客户端生成模型接入示例，检查协议与路径，附最小验证流程。

[打开工具](https://kit.modbapi.com/ai-coding-api-guide/?utm_source=github&utm_medium=referral&utm_campaign=ai-coding-api-guide&utm_content=readme&utm_term=markdown) · [模型选型手册](https://github.com/Modb-API/ai-model-guide) · [ModbAPI 模型与价格](https://modbapi.com/zh/?utm_source=github&utm_medium=referral&utm_campaign=ai-coding-api-guide&utm_content=readme&utm_term=markdown)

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

模型与协议按 2026-12-23 的公开目录整理，实际权限以当前分组为准。反馈问题时请附上输入条件和预期结果，移除个人数据与密钥。

## 如何判断配置真正生效？

先核对客户端报告的模型 ID，再用一个有明确失败用例的小任务检查结果和改动范围。

[Codex Auto Review 和 Kimi Code：如何验收审查意见？](https://guide.modbapi.com/guide-code-review.html?utm_source=github&utm_medium=referral&utm_campaign=ai-coding-api-guide&utm_content=readme&utm_term=markdown) · [codex-auto-review](https://guide.modbapi.com/codex-auto-review.html?utm_source=github&utm_medium=referral&utm_campaign=ai-coding-api-guide&utm_content=readme&utm_term=markdown) · [kimi-k2.7-code](https://guide.modbapi.com/kimi-k2.7-code.html?utm_source=github&utm_medium=referral&utm_campaign=ai-coding-api-guide&utm_content=readme&utm_term=markdown) · [模型 JSON 输出检查器 · JSON Output Checker](https://kit.modbapi.com/llm-json-checker/?utm_source=github&utm_medium=referral&utm_campaign=ai-coding-api-guide&utm_content=readme&utm_term=markdown) · [SSE 流式响应解析器 · LLM Stream Viewer](https://kit.modbapi.com/llm-sse-viewer/?utm_source=github&utm_medium=referral&utm_campaign=ai-coding-api-guide&utm_content=readme&utm_term=markdown)

## Kit · 2026-12-23

10 款客户端，含 CLI 配置片段与手填字段对照，不提供通用导入包。Roo Code 已停用，以 NextChat 替补。

- [Claude Code · 用独立终端切换 Messages 网关](https://kit.modbapi.com/ai-coding-api-guide/clients/claude-code/?utm_source=github&utm_medium=referral&utm_campaign=ai-coding-api-guide&utm_content=readme&utm_term=markdown)
- [Codex CLI · 把模型和供应商写在正确的 TOML 层级](https://kit.modbapi.com/ai-coding-api-guide/clients/codex-cli/?utm_source=github&utm_medium=referral&utm_campaign=ai-coding-api-guide&utm_content=readme&utm_term=markdown)
- [OpenCode · 给兼容适配器注册本地模型别名](https://kit.modbapi.com/ai-coding-api-guide/clients/opencode/?utm_source=github&utm_medium=referral&utm_campaign=ai-coding-api-guide&utm_content=readme&utm_term=markdown)
- [Cline · 分别检查 Plan 和 Act 的模型选择](https://kit.modbapi.com/ai-coding-api-guide/clients/cline/?utm_source=github&utm_medium=referral&utm_campaign=ai-coding-api-guide&utm_content=readme&utm_term=markdown)
- [Cherry Studio · 读懂地址预览和自动版本后缀](https://kit.modbapi.com/ai-coding-api-guide/clients/cherry-studio/?utm_source=github&utm_medium=referral&utm_campaign=ai-coding-api-guide&utm_content=readme&utm_term=markdown)
- [Chatbox · 拆开 API Host 与 API Path](https://kit.modbapi.com/ai-coding-api-guide/clients/chatbox/?utm_source=github&utm_medium=referral&utm_campaign=ai-coding-api-guide&utm_content=readme&utm_term=markdown)
- [LobeChat · 区分部署环境与浏览器里的模型列表](https://kit.modbapi.com/ai-coding-api-guide/clients/lobechat/?utm_source=github&utm_medium=referral&utm_campaign=ai-coding-api-guide&utm_content=readme&utm_term=markdown)
- [Dify · 分清模型名称、对话类型和 API 类型](https://kit.modbapi.com/ai-coding-api-guide/clients/dify/?utm_source=github&utm_medium=referral&utm_campaign=ai-coding-api-guide&utm_content=readme&utm_term=markdown)
- [n8n · 把连接凭据与节点参数分开](https://kit.modbapi.com/ai-coding-api-guide/clients/n8n/?utm_source=github&utm_medium=referral&utm_campaign=ai-coding-api-guide&utm_content=readme&utm_term=markdown)
- [NextChat · 用自定义接口替代默认代理](https://kit.modbapi.com/ai-coding-api-guide/clients/nextchat/?utm_source=github&utm_medium=referral&utm_campaign=ai-coding-api-guide&utm_content=readme&utm_term=markdown)

Guide · 2026-12-23 · [models.json](https://guide.modbapi.com/models.json) · [capabilities.json](https://guide.modbapi.com/capabilities.json)
