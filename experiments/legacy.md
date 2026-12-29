# caokittenflow 原型说明

以下是旧版 JSON 实验记录。命令从 experiments/ 目录执行，原入口现为 experiments/legacy-entry.md。当前技能使用方式见根目录 README。

把工作流当成可传递的数据。默认示例是规划、独立审查、修订。一个角色可以由不同产品承担。每个宿主自行提供角色映射、登录、权限、存储和费用控制。

## 三种用法

1. 对话式 Agent 可附上 legacy-entry.md 和 workflows/plan-review.json，再给出需求。无法调用其他模型的宿主应输出交接材料。只读文本不会自动获得调度能力。
2. 支持命令行的宿主可用 Node.js 20+，无需安装依赖。在本目录运行以下命令。每次传入同一次运行的完整产物，取返回值中的 output 作为新结果的键，再次调用直到 done 为 true。每次更改上游产物后，丢弃后续结果。

~~~powershell
'{"request":"设计一个博客搜索功能"}' | node cli.mjs
'{"request":"设计一个博客搜索功能","plan":"先实现标题匹配"}' | node cli.mjs
node ../tests/test.mjs
~~~

3. JavaScript 宿主可在浏览器或服务端直接导入 flow.mjs。由宿主提供 invoke 函数，接收单步请求，返回非空文本或抛出错误。已授权的宿主可全自动串行执行。

~~~js
import {run} from './flow.mjs'
export function start(flow, request, roles) {
  return run(flow, {request}, step => {
    const invoke = roles.get(step.role)
    if (!invoke) throw Error('未配置角色 ' + step.role)
    return invoke(step)
  })
}
~~~

## 扩展约定

复制 workflows/plan-review.json 为新文件，用 node cli.mjs workflows/新文件.json 指定。version 1 按顺序执行，inputs 只能引用 request 或更早步骤的 output。每个 output 必须唯一。文本之外的产物用宿主可访问的资源引用传递，由宿主校验权限。不同机器避免传递盘符路径。

例如，博客可用作者、编辑、作者三个角色。插件可以用分析、实现、验证三个步骤。发布应独立授权。图像或视频可通过返回素材引用接入，当前版本没有内置渲染或发布能力。

## 使用本机订阅运行规划和审查

在项目目录运行 `node live.mjs --check` （参数不可与执行确认标志混用）仅检查 agy usage 和 Codex 认证、额度，不发送推理。运行 `node ../tests/test-subscription.mjs` 使用模拟响应测试三步交接。

首次使用先在 agy 的 /config 核对 Use AI Credits 已关闭，确认登录个人订阅且没有启用 API 计费。该设置无法从 usage 的百分比推断。仅在本次确认后使用下面的命令。

~~~powershell
'设计个人博客按标题搜索的最小方案，包含验收条件。' | node live.mjs --confirmed-google-overages-off
~~~

程序会将同一请求和阶段产物传给 Gemini Neon Low、Codex、Gemini Neon Low。产物保存在输出提示的系统临时目录 artifacts 下。只提交适合两家服务处理的非敏感材料，[Gemini 适配器](../adapters/agents/invoke.md#gemini)使用标准输入。程序不读取项目源码。此原型会保留原文，不用于技能评测。

两个时间窗口都须至少剩余 20%，这是本项目的保守阈值。Codex 仅接受 ChatGPT Plus/Pro 且无额外积分。未知额度、中途出错或命令超时均停止，不重试、不切换服务商。确认参数只记录操作者声明，不会改变账户设置，也不能替代服务端的消费限制。

实际运行前由宿主确认订阅认证与超额计费开关。未确认、额度不足或找不到指定模型就停止，禁止回退到付费 API。不要把账户、代理或密钥写入工作流。运行未知来源的工作流前先审阅其指令。
