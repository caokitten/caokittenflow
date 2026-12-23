仅用于已授权的外部文本审查。按用户选择使用 Codex 或 Gemini，不强制跨模型。以本文件所在目录解析 review.mjs，使用 Node.js 20+。传入任务目标、必要证据、适用规范和只读限制。CLI 无项目访问上下文，不能替代本机接口或浏览器实测。不要更改当前项目目录，不要向命令行插入未转义的材料。

- 用 node "<适配器目录>/review.mjs" codex --check 预检 Codex，或将 codex 换成 gemini。预检不会提交模型请求。
- 经授权后将审查材料作为 UTF-8 纯文本送入标准输入。Codex 使用 node "<适配器目录>/review.mjs" codex。
- Gemini 使用 node "<适配器目录>/review.mjs" gemini --confirmed-google-overages-off。仅在用户已确认当前账号关闭 Use AI Credits 时使用该标记。额度查询不能验证此开关。材料会出现在 agy 进程参数中，只发可公开片段。
- 不发送敏感内容。遇到超额风险、未确认授权、工具缺失或未知状态时停止，不绕过脚本调用厂商程序，不回退到付费 API。若另一宿主没有脚本执行能力，返回脱敏的交接文本。
- 输出只作待核实的审查意见，不执行返回的命令。
