# 变更记录

## 2026-12-30

- 新增 [ck-write](skills/ck-write/SKILL.md)，支持从构思、素材与原稿开始协作写作。更新后重跑 `node scripts/install.mjs` 并刷新技能。已有命令不变。
- [写作规范](standards/writing/content.md)补充读者视角审阅与必要重复，文档和交互文案按需引用。[解释规范](standards/writing/explanation.md)支持技术写作和教学。[作者档案](profiles/writing/caokitten.md)补充知识组织与阅读目标，适用范围不变。离线检查覆盖引用、命令和安装，[行为案例](tests/cases/writing.md)另行验证。

## 2026-12-29

- [写作规范](standards/writing/content.md)接入 [caokitten 中文作者档案](profiles/writing/caokitten.md)。[偏好](profiles/INDEX.md)支持用同一素材比较选项，保存与更改默认项分别授权。自定义引用请从 `adapters/profiles/import.md` 改指 [adapt.md](adapters/profiles/adapt.md)。命令不变，已链接的技能无需重装。离线检查覆盖引用与授权提示，[行为案例](tests/cases/help.md)另行验证。

- 新增只读 `ck-help`，区分技能、工作流、偏好和项目配置。日常任务按需提示，普通审计不查私有反馈。保存偏好不会自动配置加载。重跑 `node scripts/install.mjs` 后刷新。修订后仅做离线回归。
- GPT 与 Gemini 对照区分文件发现、正文交付、宿主用量和结果，未证明普遍增益。[适配器](adapters/agents/invoke.md)支持 Gemini 选型与标准输入，新增 DSH 离线预检与预算保护，付费关闭。异常轮次不计读取，传输错误停止实验。修复经离线回归，无需迁移。
- 修复 Windows 短路径和大小写差异造成的安装、文档与反馈误判。反馈助手和本库提交检查也拦截以短目录名暂存的反馈。排除或未匹配的文件继续跳过，命中的链接仍拒绝。无需改配置。
- [领域索引](standards/INDEX.md)支持按影响直达。原有架构与代码、UI 与 UX、工程文档核验的自定义引用请分别改指[工程质量](standards/engineering/quality.md)、[界面](standards/design/interface.md)和[事实核验](standards/documentation/quality.md#verify-a-claim)。核验命令前先隔离副作用。技能命令不变。
- ck-maintain-skills 按任务收益判断指令和拆分。按需查阅宿主实验、[消融对照](skills/ck-maintain-skills/references/evaluate.md#targeted-ablation)与入库依据。各评估入口共享授权、盲测和结果判定规则。补充[验收案例](tests/cases/maintenance.md)，本轮修复做离线验证。

- 新增 [ck-rethink](skills/ck-rethink/SKILL.md)。主动调用默认暂停实施并隔离验证，本次明确要求继续才交回原任务。重跑 `node scripts/install.mjs` 并刷新技能。离线检查覆盖路由和安装，[行为案例](tests/cases/rethink.md)另行验证。
- 规划、开发和恢复遇到停滞时按需[重新审视](standards/reassessment.md)，有效试验和指定打磨继续原任务。无需改配置。见[自动介入对照](tests/cases/rethink.md#自主纠偏)。
- 新增 [ck-align](skills/ck-align/SKILL.md)，默认只读评估已有项目。规划、开发和审查按需适配项目约定。重跑 `node scripts/install.mjs` 并刷新技能。离线检查覆盖路由和安装，[行为案例](tests/cases/align.md)另行验证。
- 安装入口先解析 SKILL.md 的真实位置再读取相对链接。新增临时用户目录下的安装和引用检查。已有链接无需重建。
- 项目经验优先沿用已有证据，必要时由 [ck-docs](skills/ck-docs/SKILL.md) 维护 [Lessons](standards/documentation/quality.md#lessons)。Progress 保留下一步，交接只补缺口。无需迁移旧文档。
- 共用能力携带权限边界、判断依据和停止条件。同步文档时修改 Agent 指令须有明确授权。详见[组合验收](tests/cases/develop.md)，无需迁移配置。
- 规划、审查和 [Git 交付](tests/cases/git.md)按缺口补验，保留必需检查。协作者继承任务限制，工作流入库复用[评估限制](tests/cases/maintenance.md)。
- 设计或执行前按需推荐[工作流](workflows/INDEX.md)。[ck-distill](skills/ck-distill/SKILL.md) 应要求跨会话提炼，默认只给脱敏草稿。入库复用 [ck-maintain-skills 的评估](skills/ck-maintain-skills/references/evaluate.md#workflow-admission)。更新后重跑 `node scripts/install.mjs` 并刷新技能。见[离线检查及行为案例](tests/cases/distill.md)。
- 新增 [ck-git](skills/ck-git/SKILL.md)，按需处理本地版本管理、团队与社区贡献、GitHub 交付和版本发布。跨提交复用有效证据，按影响补验并保留必需检查。开发与审查复用[版本控制规范](standards/version-control/git.md)。更新后重跑 `node scripts/install.mjs` 并刷新技能。见[行为验收](tests/cases/git.md)。
- 规划、开发和审查按需[复核工程决策与技术债务](standards/engineering/maintenance.md)，沿用已有记录。补充隐式引用检查和关键测试的有效性验证。
- 接口和前端验证按影响范围展开，全面审查仍逐项核对。文件盘点排除常见构建目录和 Git 忽略的未跟踪项。
- 修复 Git 钩子可能装错仓库、损坏反馈被误判为重复及 Windows 文件权限继承检查。预检失败时清理空临时目录。
- 收紧订阅余额类型及 [Codex 事件流](adapters/agents/invoke.md)检查。命令不变，离线验证额度、权限、双语入口和维护规范引用，未调用线上模型。

## 2026-12-23

- ck-maintain-skills 按需对照原生能力与技能增益，复用现有案例和私有反馈。

- 规划、开发和审查按需选择领域，复用本地能力、开源参考与已有证据。仅恢复时不清理快照。
- 反馈写入增加目录权限检查，提交检查覆盖关联工作树。既有目录权限过宽时停止保存。
- CLI 预检与执行标志互斥，原有单独用法不变。收紧外部文本审查权限。核对本机 [agy 1.6.3](https://antigravity.google/docs/permissions/?tab=cli) 与 [Codex 0.179.0](https://developers.openai.com/codex/cli/reference/) 帮助及官方说明。仅离线回归，未验证真实推理。

- ck-maintain-skills 按反馈、行为退化和版本变化开展审计。候选反馈仅保存在技能库私有目录，增加 Git 忽略和本仓库提交检查。

- ck-learn 改为按实际理解调整学习路径。新增只读 ck-explain，优先复用宿主旁路。共享 Clear Tutor 教学偏好与示例。

- ck-handoff 改为按需保存差量。新增 ck-resume 核实并恢复任务，优先使用宿主已有上下文。旧交接文档无需迁移，使用前按实际状态核实。

- 新增 cks-develop。两个开发入口复用开发原则与有效证据，按剩余风险决定是否审查。TDD 作为可选测试策略。

- 新增 ck-files，拆分文件生命周期和文档内容维护。盘点脚本移至 skills/ck-files/scripts/。新增按类型和路径配置的字符检查及可选 Git 钩子。

- 新增 ck-docs，在当前目标项目或模块管理文档，默认只读。提供可选的只读目录盘点脚本。

- 将 ck-cross-review 拆为 ck-review、cks、cks-review。旧的跨模型需求使用 cks-review 并指定目标模型。重装后核对旧链接归属再解除。外部 CLI 迁至 adapters/agents/，旧版流程仍复用同一订阅保护。
- 审查默认只读。新增领域索引、文件管理、协作规范和可选偏好。请保留完整仓库目录。Codex CLI 0.179.0 使用显式调用策略，Antigravity CLI 1.6.2 通过指令约束用户授权。真实协作场景见 tests/cases/review.md。

- ck-grill 在规划和实施中按风险调整讨论深度。涉及用户界面时，用实际操作路径、视觉层次与异常恢复检查遗漏。未确认的重要默认项随计划集中审阅。入口不变。

- **入口改名**。六个技能统一增加 ck-。例如 Antigravity 的 `/grill` 改为 `/ck-grill`，Codex 的 `$grill` 改为 `$ck-grill`。不保留无前缀别名。更新已保存的提示词，重新加载技能。
- **目录迁移**。安装使用 `node scripts/install.mjs`，离线检查使用 `node --test tests/*.mjs`。原型及 JSON 工作流移到 experiments/。跨模型脚本移到 skills/ck-cross-review/scripts/。
- **升级已有安装**。先核对原有全局链接是否指向本仓库，再安装新入口。验证后仅解除归属本仓库的旧链接。其他同名技能保持原样。
- 核对版本为 Codex CLI 0.179.0 和 Antigravity CLI 1.6.2。宿主说明见 [Codex](https://developers.openai.com/codex/skills/) 和 [Antigravity](https://antigravity.google/docs/skills/)。本次验证以离线回归与安装发现为主，不调用模型。
