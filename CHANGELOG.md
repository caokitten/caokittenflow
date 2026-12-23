# 变更记录

## 2026-12-23

- ck-grill 在规划和实施中按风险调整讨论深度。涉及用户界面时，用实际操作路径、视觉层次与异常恢复检查遗漏。未确认的重要默认项随计划集中审阅。入口不变。

- **入口改名**。六个技能统一增加 ck-。例如 Antigravity 的 `/grill` 改为 `/ck-grill`，Codex 的 `$grill` 改为 `$ck-grill`。不保留无前缀别名。更新已保存的提示词，重新加载技能。
- **目录迁移**。安装使用 `node scripts/install.mjs`，离线检查使用 `node --test tests/*.mjs`。原型及 JSON 工作流移到 experiments/。跨模型脚本移到 skills/ck-cross-review/scripts/。
- **升级已有安装**。先核对原有全局链接是否指向本仓库，再安装新入口。验证后仅解除归属本仓库的旧链接。其他同名技能保持原样。
- 核对版本为 Codex CLI 0.179.0 和 Antigravity CLI 1.6.2。宿主说明见 [Codex](https://developers.openai.com/codex/skills/) 和 [Antigravity](https://antigravity.google/docs/skills/)。本次验证以离线回归与安装发现为主，不调用模型。
