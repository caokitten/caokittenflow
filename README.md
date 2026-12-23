# caokittenflow

当前 Agent 负责理解需求、选用技能和交付。常规操作只需要 Markdown。跨模型审查另外需要 Node.js 20+ 和目标 CLI。

| 任务 | Antigravity | Codex |
|---|---|---|
| 澄清关键决策 | /ck-grill | $ck-grill |
| 单 Agent 审查 | /ck-review | $ck-review |
| 通用多 Agent 协作 | /cks | $cks |
| 多 Agent 审查 | /cks-review | $cks-review |
| 按风险开发、维护或扩展插件 | /ck-develop | $ck-develop |
| 管理项目文件和生命周期 | /ck-files | $ck-files |
| 管理当前项目文档 | /ck-docs | $ck-docs |
| 多 Agent 协作开发 | /cks-develop | $cks-develop |
| 系统学习和练习 | /ck-learn | $ck-learn |
| 项目内即时解释 | /ck-explain | $ck-explain |
| 交接与按需快照 | /ck-handoff | $ck-handoff |
| 核实状态并恢复任务 | /ck-resume | $ck-resume |
| 检查技能是否需要调整 | /ck-maintain-skills | $ck-maintain-skills |

在仓库根目录运行 `node scripts/install.mjs`，将 skills 下各目录链接到 ~/.agents/skills。再次运行可补齐缺失入口，同名冲突停止。更新源文件后重新加载技能。移动仓库前先解除对应目录链接，不要删除源目录。其他宿主保留 skills/、standards/、profiles/、adapters/ 相对结构。跟随链接后从真实 SKILL.md 路径解析引用。

[Antigravity CLI](https://antigravity.google/docs/skills/) 用 /skills reload 刷新。在已信任的工作区输入 / 查看候选。[Codex](https://developers.openai.com/codex/skills/) 使用 $ 加技能名或 /skills 选择。若当前会话未刷新则新开会话。普通技能可按 description 匹配。cks 系列必须由用户明确选择，Codex 另有显式调用策略。普通聊天无需加载。

## 学习与即时解释

[ck-learn](skills/ck-learn/SKILL.md) 用于独立学习，按目标调整课程。[ck-explain](skills/ck-explain/SKILL.md) 用于项目中的局部疑问。两者默认使用 [Clear Tutor](profiles/learning/clear-tutor.md)。其他模型也可以只加载该文件。具体教法可调整，只有明确确认的长期偏好才写入档案。

希望隔离时先用宿主提供的旁路入口，如 Antigravity 的 /btw 或支持 /side 的 Codex 客户端。在旁路中提问，按宿主能力选择技能。不要假设嵌套斜杠命令可用。直接在主会话调用解释技能仍占用该会话上下文。只有用户主动要求，才带回所选结论。

## 交接与恢复

- `$ck-handoff 暂停搜索模块开发，保留明天接手所需的上下文`。已有进度用引用，补充未沉淀的取舍、假设和待核实操作。
- `/ck-resume 搜索模块`。复核实际状态后在仍有效的授权内继续。只看现状可追加“仅恢复上下文”。
- 宿主能可靠续接时无需额外落盘。必要时使用已忽略的 .ck/handoffs/<task-id>.md，按任务维护当前有效快照。完成或取消时有权才标记关闭，不按日期自动删除。详见[连续性规范](standards/context/continuity.md)。

## 项目文档管理

[ck-files](skills/ck-files/SKILL.md) 负责物理归属与生命周期。一次性材料放系统临时目录，需要跨会话延续的材料按需放 .ck/，长期知识归项目文档。参见[字符预算、项目覆盖和 Git 钩子](docs/doc-check.md)。

[ck-docs](skills/ck-docs/SKILL.md) 在当前会话负责的项目或指定模块工作。单独调用只盘点，明确请求全面整改时才全量整理。开发时主动同步本次变更影响的说明。使用 `$ck-docs 只同步 web 模块此次变更涉及的使用说明和索引` 可限定写入范围。沿用目标项目约定，缺少约定时参考[文档归属表](standards/documentation/placement.md)。技能仓库本身的维护由 ck-maintain-skills 负责。

## 开发与验证

两个开发入口共享[开发原则](standards/engineering/development.md)。变更需要验证，系统审查和 TDD 按风险及需求选用。单 Agent 使用 `$ck-develop`。显式使用 `$cks-develop` 要求真实协作，主 Agent 负责集成并判断是否再安排独立审查。

## 试用

- `/ck-grill 我想做一个博客搜索插件，只讨论会改变方案的决定。`
- `$ck-develop 修复标题搜索忽略空白的问题，验证正文不会命中。`
- `$cks-review 请用 Gemini 审查上面的公开方案，先不要改代码。`
- `/ck-maintain-skills 检查最近的 CLI 更新是否影响 cks-review，先审计不改动。`

## 审查范围与权限

- `/ck-review 全面审查博客项目` 由当前 Agent 盘点 API、浏览器路径和适用维度。允许在独立临时环境创建测试，无法安全验证时标明缺口。
- `/cks-review 只看本次改动` 至少需要一名真实协作者。默认优先宿主原生协作并继承会话模型。任务分配由主 Agent 决定。无法协作时报告阻塞。
- `$cks 对比两份计划` 可用于任意领域。仅明确授权后才能外发材料。协作不自动允许写入。
- 审查默认在会话内报告。永久修改、保存报告或添加长期测试须明确授权。需要修复时由主 Agent 复核后另行实施。

[共享索引](standards/INDEX.md) 按需加载领域规则。[项目文件规范](standards/files.md) 覆盖本套技能的文件操作。[偏好目录](profiles/INDEX.md) 支持选择与导入，风格偏好单独列出。其他项目可在自己的 Agent 规则中引用这份文件规范。

## 跨模型调用

主会话负责选择、脱敏、发起与复核。脚本只请求一次目标模型，Gemini 与 Codex 可互审。详见 [调用与费用边界](adapters/agents/invoke.md)。在仓库根目录运行以下预检，不发送推理请求。

~~~sh
node adapters/agents/review.mjs codex --check
node adapters/agents/review.mjs gemini --check
~~~

继承原型保护策略。两个额度窗口各需至少剩余 20%。Codex 要求 ChatGPT Plus/Pro 登录且无额外积分。Gemini 要求确认关闭超额积分，CLI 的额度查询无法证明开关状态。子进程只继承白名单环境变量。失败不切换服务或付费 API。保护范围仅限本脚本发起的调用。

## 维护

[ck-maintain-skills](skills/ck-maintain-skills/SKILL.md) 根据实际反馈、模型和宿主变化按需审计。日常使用只记录已授权、有长期价值的脱敏候选。记录位于技能库的 `.ck/feedback/`，不写入当前项目。详见[维护与私有反馈](docs/maintenance.md)。

从 [维护规范](docs/maintenance.md) 开始，查看 [变更记录](CHANGELOG.md)。在仓库根目录运行 `node --test tests/*.mjs` 执行离线回归。首次运行的终端信任和账号隐私选项由用户管理。

[旧版流程](experiments/legacy.md) 仅作对照和回归。原命令改为 `node experiments/cli.mjs` 和 `node experiments/live.mjs`。
