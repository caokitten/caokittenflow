# caokittenflow

[English](README.md) · 简体中文 · [MIT](LICENSE)

一套面向 AI Agent 的 Markdown 技能集。各技能可独立使用，也可按需组合，涵盖需求讨论、开发、写作、审查、学习与协作。

在 Codex 中试试这条请求。

```text
$ck-grill 给博客加搜索。先看现有项目能复用什么，给出推荐方案和计划。
只有会改变用户体验、维护成本或需要我授权的决定才问我。先不写代码。
```

## 快速开始

准备 Git 和 Node.js 20+，无需 npm 依赖。保留克隆目录。

```sh
git clone https://github.com/caokitten/caokittenflow.git
cd caokittenflow
node scripts/install.mjs
```

不知道命令名时，直接向 `ck-help` 描述目标。它只给建议和用法，不执行操作。

| 宿主 | 刷新与发现 | 第一次试用 |
|---|---|---|
| [Antigravity CLI](https://antigravity.google/docs/skills/) | 在已信任的工作区运行 `/skills reload`，输入 `/` 查看候选 | `/ck-help 能从截图里提取我喜欢的设计风格吗？` |
| [Codex](https://developers.openai.com/codex/skills/) | 输入 `$` 或打开 `/skills`，未刷新时新开会话 | `$ck-help 项目文档总是越写越长，有什么办法？` |

脚本把技能链接到 `~/.agents/skills/`（Windows 目录联接），遇同名冲突停止。更新后重跑可补齐缺失链接。卸载或移动仓库前，仅解除指向本仓库的链接。

其他宿主需保留相对结构，从真实的 `SKILL.md` 路径解析引用。

## 全部技能

**`ck-` 由当前 Agent 独立完成。** 普通技能也可以由宿主根据描述匹配。**`cks` 和 `cks-` 表示你明确要求多 Agent 协作。** 默认优先使用宿主原生协作，能继承时使用当前会话模型。无法取得真实协作者的结果时，主 Agent 应说明缺口。

| 任务 | Antigravity | Codex |
|---|---|---|
| [查找技能、工作流与定制选项](skills/ck-help/SKILL.md) | /ck-help | $ck-help |
| [接手已有项目与适配规范](skills/ck-align/SKILL.md) | /ck-align | $ck-align |
| [澄清关键决策](skills/ck-grill/SKILL.md) | /ck-grill | $ck-grill |
| [跳出错误循环或优化陷阱](skills/ck-rethink/SKILL.md) | /ck-rethink | $ck-rethink |
| [单 Agent 审查](skills/ck-review/SKILL.md) | /ck-review | $ck-review |
| [通用多 Agent 协作](skills/cks/SKILL.md) | /cks | $cks |
| [多 Agent 审查](skills/cks-review/SKILL.md) | /cks-review | $cks-review |
| [按风险开发、维护或扩展插件](skills/ck-develop/SKILL.md) | /ck-develop | $ck-develop |
| [管理 Git、社区贡献与版本发布](skills/ck-git/SKILL.md) | /ck-git | $ck-git |
| [管理项目文件和生命周期](skills/ck-files/SKILL.md) | /ck-files | $ck-files |
| [构思、创作与修改文章](skills/ck-write/SKILL.md) | /ck-write | $ck-write |
| [管理当前项目文档](skills/ck-docs/SKILL.md) | /ck-docs | $ck-docs |
| [多 Agent 协作开发](skills/cks-develop/SKILL.md) | /cks-develop | $cks-develop |
| [系统学习和练习](skills/ck-learn/SKILL.md) | /ck-learn | $ck-learn |
| [项目内即时解释](skills/ck-explain/SKILL.md) | /ck-explain | $ck-explain |
| [交接与按需快照](skills/ck-handoff/SKILL.md) | /ck-handoff | $ck-handoff |
| [核实状态并恢复任务](skills/ck-resume/SKILL.md) | /ck-resume | $ck-resume |
| [从实践中提炼可复用方法](skills/ck-distill/SKILL.md) | /ck-distill | $ck-distill |
| [评估和维护技能与工作流](skills/ck-maintain-skills/SKILL.md) | /ck-maintain-skills | $ck-maintain-skills |

## 如何组合使用

以博客搜索为例，各步骤可独立使用。

| 阶段 | 在 Codex 中输入 |
|---|---|
| 接手 | `$ck-align 今后由我维护这个博客。改搜索前，哪些约定需要保留，哪些需要核实？` |
| 讨论方案 | `$ck-grill 对比本地索引与搜索服务，考虑移动端交互、空结果和部署限制。` |
| 实施 | `$ck-develop 按已确认的本地索引方案实现标题搜索，验证正文不会命中。` |
| 重新审视 | `$ck-rethink 索引构建更快了，搜索结果仍然过期。先停下修改，建议下一步查什么。` |
| 临时提问 | `$ck-explain 用当前搜索功能解释什么是倒排索引，先不改变开发计划。` |
| 独立复核 | `$cks-review 只审查这次变更，重点检查移动端和索引更新，不修改项目。` |
| 准备贡献 | `$ck-git 核对目标分支，在对话里起草 PR，先不推送或发表。` |
| 暂停 | `$ck-handoff 留下明天接手搜索模块需要的上下文。` |
| 继续 | `$ck-resume 恢复搜索模块，仅汇报现状，先不继续开发。` |
| 写作 | `$ck-write 用我的搜索功能开发记录写一篇复盘，先在对话里试写两种开头。` |
| 提炼 | `$ck-distill 这次搜索修复为什么有效？在对话中提炼可复用的方法和适用边界。` |

单人复核用 `$ck-review`。在 Antigravity CLI 中将前缀换成 `/`。

- **重新审视**　即使已授权修复，主动调用 `$ck-rethink` 也默认暂停实施，只读讨论。若希望判断后接着做，在本次请求中说明即可。
- **版本与协作**　`ck-git` 按[仓库规范](standards/version-control/git.md)核对交付条件。获准开发时，可为新建的独立长期项目初始化本地 Git，按需提交已验证的阶段成果。已有项目初始化、远程写入、合并和发布需有相应授权。
- **学习与解释**　两者共享 [Clear Tutor](profiles/learning/clear-tutor.md)。若要隔离上下文，先打开宿主的旁路会话。
- **文章创作**　`ck-write` 从构思、素材或已有草稿开始，可以只讨论方向、共同试写，也可以直接成稿。写作和审阅关注读者能否跟上思路，复杂推导、算例与知识迁移按需参考[解释规范](standards/writing/explanation.md)。发布需明确授权。
- **文件与文档**　`ck-files` 管位置与生命周期，`ck-docs` 管内容和索引。默认只盘点，全面整改需明确提出。见[字符预算与 Git 检查](docs/doc-check.md)。
- **交接与恢复**　优先原生续接，必要时才保存[交接快照](standards/context/continuity.md)。恢复时核实状态与授权。

## 设计原则

- **适应已有项目。** `ck-align` 默认只读。日常任务按需复用[项目对齐规范](standards/alignment.md)，无需额外执行接入流程。扩大评估范围不会扩大写入权限。
- **只追问关键决策。** 先查已有信息，沿真实使用路径寻找盲区。质疑需求时提供依据、影响和替代方案。
- **先复用，再实现。** 设计或执行前仍需选方案时，结合宿主能力和[开源方案](standards/reuse.md)比较[相关工作流](workflows/INDEX.md)。有收益才推荐，条件未变就沿用。
- **按需保留经验。** `ck-docs` 用 [Lessons](standards/documentation/quality.md#lessons) 补足项目记录。按需调用 `ck-distill` 跨会话提炼脱敏草稿，入库前先[评估迁移价值](skills/ck-maintain-skills/references/evaluate.md#workflow-admission)。入库与公开分别授权。
- **按影响选择领域。** 简单修正可直达相关规则。涉及多个领域时，从[领域索引](standards/INDEX.md)选择所需规范。修复移动端遮挡也应考虑浏览器验证，无需为此启动完整审查。
- **复用已有证据。** 同一版本、环境和覆盖范围内的有效验证可以沿用。独立审查、需求变化或证据不足时补查。TDD 和额外审查由任务需要决定。
- **按需选用[偏好](profiles/INDEX.md)。** 以 caokitten 身份创作或审阅中文作品时，[写作规范](standards/writing/content.md)默认选用作者档案。说不清喜欢哪种文风时，可以说“用同一段素材试写几版，我来挑”。相关技能也可[按需建议](standards/INDEX.md#offering-options)试写。保存偏好和更改默认项需分别授权。

## 权限、隐私与费用

审查默认只读，允许在隔离环境中创建临时测试。永久改动、保存报告和添加长期测试需要明确授权。选择多 Agent 不自动授权外发材料或修改项目。Skill 提供行为指引，实际隔离依赖宿主权限与运行环境。

可选的 [CLI 适配器](adapters/agents/invoke.md)支持通过 Codex 和 Gemini 订阅进行文本审查。以下预检分别运行，不发起推理。DSH 仅检查本机兼容性，付费执行关闭。

```sh
node adapters/agents/review.mjs codex --check
node adapters/agents/review.mjs gemini --check
node adapters/agents/review.mjs dsh --check
```

订阅审查要求两个额度窗口均至少剩余 20%。Codex 要求 ChatGPT Plus 或 Pro 且无额外积分。Gemini 需手动确认关闭 Use AI Credits，可从预检列表选择模型。实际调用消耗额度，失败不回退到付费 API。[跨模型与跨宿主评测](skills/ck-maintain-skills/references/evaluate.md#cross-model-and-host-checks)按每个组合各自的基线比较。

## 仓库结构

```text
skills/
  ck-grill/SKILL.md          单 Agent 入口示例
  cks-review/SKILL.md        多 Agent 入口示例
  ck-maintain-skills/
    SKILL.md                 触发条件、任务目标与权限
    references/              特定场景才加载的说明
    scripts/                 技能专属的确定性操作
standards/                   跨技能共享的领域规范
workflows/                   轻量索引与可复用方法
profiles/                    可选择的个人偏好与文档预算
adapters/                    模型 CLI、Git、GitHub 和偏好适配
scripts/                     安装等仓库级工具
tests/                       离线回归与行为案例
docs/                        维护指南与项目文档检查
experiments/                 早期编排原型，日常使用无需运行
```

例如 [cks-review](skills/cks-review/SKILL.md) 复用 [cks](skills/cks/SKILL.md) 的协作约定与 [ck-review](skills/ck-review/SKILL.md) 的审查方法。两种开发入口共享[开发规范](standards/engineering/development.md)。

## 维护与验证

模型升级或出现退化时，用 `$ck-maintain-skills` 结合[行为案例](tests/cases/)，[评估相较原生能力的增益](skills/ck-maintain-skills/references/evaluate.md)。

即使在审计中，列举或读取私有反馈也需明确授权。保存须另获授权。脱敏记录只写入本仓库的 `.ck/feedback/`，不进入 Git，也不写入其他项目。记录为本地明文，目录权限检查失败时停止保存。

在仓库根目录运行离线回归（需要 Git 和 Node.js）。通过检查不代表模型行为有所提升。

```sh
node --test tests/*.mjs
```

[维护规范](docs/maintenance.md) · [变更记录](CHANGELOG.md) · [早期流程与迁移](experiments/legacy.md)
