# 项目文档字符检查

在目标 Git 仓库使用 Node.js 20+。脚本位置相对 caokittenflow 源码根目录。用目标项目的当前工作目录运行检查，技能安装不会自动安装 Git 钩子。

~~~powershell
$ck = 'C:\path\to\caokittenflow'
node "$ck/skills/ck-docs/scripts/check-docs.mjs" README.md docs/guide.md
node "$ck/skills/ck-docs/scripts/check-docs.mjs" --staged
~~~

文件模式读取工作树。提交模式只检查暂存的新增、改动、改名后文件和暂存版配置。删除文件不检查。只改配置不会触发历史文档全面整改。

CI 在干净检出后应显式传入待查文件路径。此时 `--staged` 没有暂存差异，即使退出码为零也没有检查任何文档。

## 项目覆盖

默认检查 Markdown 和 MDX。详见[默认值](../profiles/documentation/default.json)。按需创建 .ck/docs.json，建议共享这一个配置，忽略 .ck/ 内的任务材料。

~~~json
{
  "limits": { "plan": [2000, 4000], "note": [600, 1200] },
  "paths": { "docs/roadmap/**": "plan", "notes/*.md": "note" },
  "exclude": ["docs/generated/**", "blog/**"]
}
~~~

先排除，再按项目 paths 顺序匹配，最后查默认路径，首个匹配生效。相对仓库根路径，大小写不敏感。星号匹配同层，双星号匹配跨层。未匹配的文件跳过。使用 [警告值, 上限]，大于警告值提醒，大于上限拒绝。按 UTF-8 解码，忽略开头 BOM，将 CRLF 和 CR 统一成 LF，空格、换行和标记计入 Unicode 码点。无分词器或模型调用。

## 安装到选定仓库

仅在用户授权后，从目标仓库根目录运行以下命令。

~~~powershell
node "$ck/adapters/git/install.mjs" (Get-Location).Path
~~~

安装器仅在目标仓库的公共 Git 目录添加本地 pre-commit，忽略父进程指定的其他工作树。关联工作树共享钩子。遇到符号链接重定向、已有钩子或自定义 hooksPath 时停止。可在已有钩子中集成上面的 --staged 命令并传递非零退出码。

钩子依赖当前 Node 和技能库的绝对位置。移动前检查安装输出路径，只移除自己安装且带 caokittenflow docs 标识的钩子，再重新安装。本地钩子可绕过，不随克隆传播。

检查器只报告，不修改、暂存或提交文档。失败后先删除重复内容，再按主题拆分并维护索引。语义、安全和过期判断由 [ck-docs](../skills/ck-docs/SKILL.md) 负责。
