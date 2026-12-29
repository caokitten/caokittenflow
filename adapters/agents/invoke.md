# 外部模型适配

仅由获授权的协调者使用。评测先应用[对照规则](../../skills/ck-maintain-skills/references/evaluate.md#compare-only-the-variable-in-question)。只发获准公开的合成材料。不得发送项目私有内容、反馈原文、密钥或评分答案。不要执行模型输出。遇到工具、权限、额度或隔离问题停止，不自动重试或换模型。

从仓库根目录用 Node.js 20+ 调用 [review.mjs](review.mjs)。`--check` 单独使用，不接收任务。Codex 和 Gemini 预检会访问账号服务。实际文本审查将 UTF-8 材料交给标准输入。临时工作目录不会隔离宿主全部历史、插件或全局记忆。无法排除控制组污染或原文留存时跳过评测。

## Codex

`node adapters/agents/review.mjs codex --check` 核对 ChatGPT Plus/Pro、零额外积分和两个额度窗口。订阅适配器要求两个窗口均至少剩余 20%。授权后去掉预检标志可做文本审查。请求临时只读会话并禁用命令、搜索与协作，仅接受一个完整的[非交互轮次](https://developers.openai.com/codex/noninteractive/)。

## Gemini

`node adapters/agents/review.mjs gemini --check` 检查两个窗口的剩余量并列出本机模型。仅在用户已确认当前账号关闭 Use AI Credits 后，才可将预检标志换成 `--confirmed-google-overages-off`。可在其后追加 `--model <完整 ID>`。默认沿用 `gemini-4-neon-low`，缺失即停。额度查询不能验证积分开关。

[Gemini 适配器](gemini.mjs)用独立进程和标准输入发送一个事件，请求本次禁用超额积分、斜杠展开、读写、命令、网址及 MCP 操作。只接受同一会话的完整文本事件。拒收工具活动不能撤销已发生的副作用。要求可证明的零访问时，必须另有宿主隔离保证。

## DSH

`node adapters/agents/review.mjs dsh --check` 只在空临时主目录检查版本与 Headless 参数。默认配置可使用官方 API、持久化会话及自动重试。**本版未接入真实扣费执行器**，命令行拒绝所有 DSH 推理参数。密钥、余额、用量估算或命令行标志均不能授权扣费。

[DSH 适配器](dsh.mjs) 的 `dshExperiment(approval, host)` 仅供已隔离且具备强制限额的可信宿主接入，仓库测试使用模拟宿主。

- 用户按实验一次性批准唯一实验标识、目标模型、币种和总额。金额用分或美分整数。变更范围或新实验重新授权，不逐次询问。
- 宿主须在调用前核验授权和服务端总上限，跨进程防止预算复用，固定官方 API、模型和隔离配置，禁用重试、续接、额外工具和原文留存。不得用自报布尔值代替核验。
- 每次串行预留最坏费用，余额不足不调用。宿主执行单次上限并负责超时终止。任务走 stdin，只有进程正常退出、单轮单步成功且答案一致才接受。错误、超时或终止信号优先于成功文本，立即停止整个实验，不退还预留额。

## 读取证据

[measureReads](reads.mjs) 仅分析独立隔离的宿主试验。传入宿主名（`gemini` 或 `dsh`）、完整进程结果（含 `status`、`stdout` 和异常标志）、唯一获准的读取工具名及匿名标识到唯一正文的映射。文本审查仍禁止工具。

只统计成功交付且与完整正文一致的次数与累计字符数。仅在确认全量记录时，空数组才代表零读取。异常、冲突、截断、其他工具或缺失回执均抛错，按证据不足处理。成功的文件访问可单列。行数与字节摘要不能证明正文交付，字符数不能替代宿主输入 Token。

2026-12-29 核对 [agy 事件](https://antigravity.google/docs/cli/headless/)、[积分设置](https://antigravity.google/docs/plans/)和 [DSH Headless](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/bundle/headless/README.md)。agy 1.6.4 实测文本审查，独立试验的 `read_file` 仅回传摘要。1.6.5 仅核对参数。DSH 0.2.0-rc.2 仅离线核对参数与事件，未调用付费 API。
