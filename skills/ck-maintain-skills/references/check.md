在源码根目录验证目标。仅在存在对应文件时运行仓库检查。

维护 caokittenflow 时先读源码根目录 AGENTS.md 和 docs/maintenance.md。核对 ck- 命名、安装链接、README 命令表和 CHANGELOG 迁移说明。不要把本仓库的命名规则应用到其他项目。

1. 对照官方资料核实发现位置、名称、描述、手动调用与自动匹配。Codex 参考 https://developers.openai.com/codex/skills/ ，Antigravity 参考 https://antigravity.google/docs/skills/ 。记录实际版本而非猜测新版本能力。
2. caokittenflow 运行 node tests/test-skills.mjs、node tests/test.mjs、node tests/test-subscription.mjs。检查引用文件和已安装入口实际指向的内容。结构验证不代表真实触发。
3. 示例：针对 ck-cross-review，“让另一模型独立检查方案”应触发，“总结这段方案”不应触发，“审查者要求再找另一模型”必须停止递归。针对本技能，区分“检查模型升级对 Skill 的影响”和“升级应用依赖”。
4. 用真实宿主验证变更时遵守费用和数据授权。失败先定位原因，恢复本次修改前的受影响内容，保留并发修改。反馈中分开说明模拟、结构检查与真实运行。
