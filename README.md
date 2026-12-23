# caokittenflow

当前 Agent 负责理解需求、选用技能和交付。常规操作只需要 Markdown。跨模型审查另外需要 Node.js 20+ 和目标 CLI。

| 任务 | Antigravity | Codex |
|---|---|---|
| 澄清关键决策 | /ck-grill | $ck-grill |
| 让另一模型独立复核 | /ck-cross-review | $ck-cross-review |
| 按风险开发、维护或扩展插件 | /ck-develop | $ck-develop |
| 快速学习和练习 | /ck-learn | $ck-learn |
| 跨会话交接 | /ck-handoff | $ck-handoff |
| 检查技能是否需要调整 | /ck-maintain-skills | $ck-maintain-skills |

在仓库根目录运行 `node scripts/install.mjs`，将 skills 下各目录链接到 ~/.agents/skills。再次运行可补齐缺失入口，同名冲突停止。更新源文件后重新加载技能。移动仓库前先解除对应目录链接，不要删除源目录。其他宿主可以复制整个技能文件夹或直接加载 SKILL.md。

[Antigravity CLI](https://antigravity.google/docs/skills/) 用 /skills reload 刷新。在已信任的工作区输入 / 查看候选。[Codex](https://developers.openai.com/codex/skills/) 使用 $ 加技能名或 /skills 选择。若当前会话未刷新则新开会话。宿主也可以根据 description 自主选择。普通聊天无需加载。

## 试用

- `/ck-grill 我想做一个博客搜索插件，只讨论会改变方案的决定。`
- `$ck-develop 修复标题搜索忽略空白的问题，验证正文不会命中。`
- `$ck-cross-review 请用 Gemini 审查上面的公开方案，先不要改代码。`
- `/ck-maintain-skills 检查最近的 CLI 更新是否影响 ck-cross-review，先审计不改动。`

## 跨模型调用

主会话负责选择、脱敏、发起与复核。脚本只请求一次目标模型，Gemini 与 Codex 可互审。详见 [调用与费用边界](skills/ck-cross-review/references/invoke.md)。在仓库根目录运行以下预检，不发送推理请求。

~~~sh
node skills/ck-cross-review/scripts/review.mjs codex --check
node skills/ck-cross-review/scripts/review.mjs gemini --check
~~~

继承原型保护策略。两个额度窗口各需至少剩余 20%。Codex 要求 ChatGPT Plus/Pro 登录且无额外积分。Gemini 要求确认关闭超额积分，CLI 的额度查询无法证明开关状态。子进程只继承白名单环境变量。失败不切换服务或付费 API。保护范围仅限本脚本发起的调用。

## 维护

从 [维护规范](docs/maintenance.md) 开始，查看 [变更记录](CHANGELOG.md)。在仓库根目录运行 `node --test tests/*.mjs` 执行离线回归。首次运行的终端信任和账号隐私选项由用户管理。

[旧版流程](experiments/legacy.md) 仅作对照和回归。原命令改为 `node experiments/cli.mjs` 和 `node experiments/live.mjs`。
