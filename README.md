# dsh-workbench-me

这不是插件，是我的 DSH（DeepSeek Harness）插件清单与配置。

「我的推荐」「我的收藏」是两个**插件索引源**。在 DSH「插件 → 发现」里添加地址，就能把插件一个个点着装回来。每个插件另有一页说明：它是做什么的、我固定在哪个版本、已知的坑、推荐配置。

网页版：<https://blog.zeronote.org.cn/dsh-workbench-me/>。GitHub Pages 把仓库里的 Markdown 直接渲染成网页，和这里的内容是同一份。

## 索引源地址

DSH → 插件 → 发现 → 添加索引源，粘贴地址。看不到「发现」页时，先在「插件 → 实验性插件」里打开「自定义插件索引」。

| 清单 | 地址（GitHub Pages） | 本机实测（2026-12-03） |
| --- | --- | --- |
| 我的推荐 | `https://blog.zeronote.org.cn/dsh-workbench-me/indexes/picks.json` | 200，0 跳转，1.2 到 1.7 s |
| 我的收藏 | `https://blog.zeronote.org.cn/dsh-workbench-me/indexes/favorites.json` | 200，0 跳转，1.4 到 4.5 s |

在浏览器里打开这两个地址，看到的是以 `"format": 1` 开头的 JSON，和仓库 `indexes/` 里的文件逐字节相同。

Pages 打不开时，换 jsDelivr 镜像的地址，文件是同一份。它有缓存，提交后不会马上变，见下面「jsDelivr 备用地址的缓存」：

| 清单 | 备用地址（jsDelivr 镜像） |
| --- | --- |
| 我的推荐 | `https://cdn.jsdelivr.net/gh/bluesky8318/dsh-workbench-me@main/indexes/picks.json` |
| 我的收藏 | `https://cdn.jsdelivr.net/gh/bluesky8318/dsh-workbench-me@main/indexes/favorites.json` |

注意：

- 加进 DSH 的只有「索引源地址」表里的两个地址。一个清单加一个就够。之前加过 jsDelivr 地址的，先在「管理索引源」里删掉，再加 Pages 的，免得同一张清单加了两份。
- Pages 为什么以前只做备用：本机时好时坏。同一个 IP 上，`github.io` 域名能通，自定义域名 `blog.zeronote.org.cn` 会在连接后 5 秒被掐断，博客首页也一样。多半是本机代理对这个域名的分流规则导致的，换一个网络环境可能相反。2026-12-03 复测是通的；jsDelivr 的缓存问题反而更实际（见下），所以改回 Pages 主用。两个地址都留着，哪个通用哪个。
- 索引地址必须直接返回 2xx，不能跳转。`bluesky8318.github.io/...` 会 301，不要用。
- 提交后 Pages 构建 30 秒左右，CDN 缓存 10 分钟，DSH 自己再缓存 10 分钟。所以一次提交最多二十来分钟生效；点 DSH 里的刷新可以跳过最后那 10 分钟。
- 索引源按 profile 保存。新建 profile 或换机器，要重新添加。

### jsDelivr 备用地址的缓存

jsDelivr 的 `@main` 地址有缓存：CDN 边缘最长 12 小时（响应头 `s-maxage=43200`），浏览器还会自己缓存 7 天（`max-age=604800`）。所以提交之后打开它，看到的很可能还是旧文件。浏览器的硬刷新只能跳过浏览器自己的那份，跳不过 CDN 的。

手动清缓存：把地址里的 `cdn.jsdelivr.net` 换成 `purge.jsdelivr.net`，其余不变，在浏览器里打开。返回的 `"status": "finished"` 只说明请求被受理了，不保证每个节点都清掉。2026-12-03 实测：清了两次，5 个节点里仍有 3 个是旧文件。这个地址返回的是刷新结果，不是索引内容，不能加进 DSH。

想确认一次提交有没有上去，不要看 `@main`。用按提交号固定的地址，例如 `.../dsh-workbench-me@<提交号>/indexes/favorites.json`，它内容不变，不会被缓存成旧版本；或者直接看 Pages 的地址。

## 新机恢复

1. 装 DSH，打开「自定义插件索引」实验性插件。
2. 在「发现」页添加上面两个地址。
3. 在「我的推荐」里逐个安装。点开插件详情，主页链接就是说明页；有推荐配置的，按说明贴回 profile。

## 清单

两个清单都锁定版本：每个插件只列一个版本，DSH 卡片推荐的就是它。想升级，改 JSON 里的 `version` 和 `publishTimestamp`。平时不用手动改：每天 8 点有自动流程跟进新版本，见下面「自动跟进新版本」。

**收藏是全集，推荐是子集。** 进了「我的推荐」的插件，一定也在「我的收藏」里；反过来不要求。这条只靠文档约束，仓库里没有脚本检查。

### 我的推荐（`indexes/picks.json`）

| 插件 | 固定版本 | 它做什么 | 推荐配置 |
| --- | --- | --- | --- |
| [dshmarket](plugin-notes/dshmarket/) | 1.88.11 | 可视化插件市场 | 无 |
| [billion-context](plugin-notes/billion-context/) | 0.1.219 | 上下文压缩 | 无 |
| [dsh-context](plugin-notes/dsh-context/) | 0.100.1 | 上下文面板 | 无 |
| [dsh-prompt](plugin-notes/dsh-prompt/) | 0.4.41 | Prompt 工具箱 | 无 |
| [dsh-plugin-zn-agent-client](plugin-notes/dsh-plugin-zn-agent-client/) | 0.4.0 | ACP 调用本机 CLI agent | [有](plugin-notes/dsh-plugin-zn-agent-client/config.patch.yml) |
| [dsh-better-sidebar](plugin-notes/dsh-better-sidebar/) | 0.36.0 | 更好的侧栏 | 无 |
| [dsh-herdr](plugin-notes/dsh-herdr/) | 0.1.0 | Herdr 终端 | 无 |
| [@michengai/dsh-btw](plugin-notes/@michengai/dsh-btw/) | 1.6.0 | 旁问 | 无 |
| [dsh-mobile-plugin](plugin-notes/dsh-mobile-plugin/) | 0.5.223 | 手机远程控制 | 无 |

### 我的收藏（`indexes/favorites.json`）

| 插件 | 固定版本 | 它做什么 | 推荐配置 |
| --- | --- | --- | --- |
| [dshmarket](plugin-notes/dshmarket/) | 1.88.11 | 可视化插件市场 | 无 |
| [billion-context](plugin-notes/billion-context/) | 0.1.219 | 上下文压缩 | 无 |
| [dsh-context](plugin-notes/dsh-context/) | 0.100.1 | 上下文面板 | 无 |
| [dsh-prompt](plugin-notes/dsh-prompt/) | 0.4.41 | Prompt 工具箱 | 无 |
| [dsh-plugin-zn-agent-client](plugin-notes/dsh-plugin-zn-agent-client/) | 0.4.0 | ACP 调用本机 CLI agent | [有](plugin-notes/dsh-plugin-zn-agent-client/config.patch.yml) |
| [dsh-better-sidebar](plugin-notes/dsh-better-sidebar/) | 0.36.0 | 更好的侧栏 | 无 |
| [dsh-herdr](plugin-notes/dsh-herdr/) | 0.1.0 | Herdr 终端 | 无 |
| [@michengai/dsh-btw](plugin-notes/@michengai/dsh-btw/) | 1.6.0 | 旁问 | 无 |
| [@michengai/dsh-skills-manager](plugin-notes/@michengai/dsh-skills-manager/) | 1.5.26 | Skills 管理器 | [有](plugin-notes/@michengai/dsh-skills-manager/config.patch.yml) |
| [@michengai/dsh-archive-manager](plugin-notes/@michengai/dsh-archive-manager/) | 1.12.0 | 会话归档管理 | 无 |
| [@getnote/dsh-plugin](plugin-notes/@getnote/dsh-plugin/) | 0.7.1 | 得到大脑笔记 | 无 |
| [ds-bot](plugin-notes/ds-bot/) | 0.4.15 | 常驻 Bot 团队 | 无 |
| [dsh-guizang-design](plugin-notes/dsh-guizang-design/) | 0.1.4 | 歸藏设计 | 无 |
| [dsh-media-desk](plugin-notes/dsh-media-desk/) | 2.7.2 | 新媒体创作台 | 无 |
| [dsh-obsidian-bridge](plugin-notes/dsh-obsidian-bridge/) | 0.1.18 | Obsidian 库工作台 | 无 |
| [dsh-plugin-zn-documd](plugin-notes/dsh-plugin-zn-documd/) | 2.2.0 | Zn docu.md 预览 | 无 |
| [dsh-mobile-plugin](plugin-notes/dsh-mobile-plugin/) | 0.5.223 | 手机远程控制 | 无 |

## 推荐配置怎么用

- 每个插件的配置片段在 `plugin-notes/<包名>/config.patch.yml`。没有这个文件，就是没有推荐配置。
- 用法：追加到 `~/.dsh/profiles/<profile>/cordis.patch.yml` 的数组末尾。顶格的 `- id:` 和文件里已有的条目对齐。
- 规则：
  - 条目的 `id` 必须和 DSH 配置树里的条目 id 一致。所以片段都是从我的 profile 里抄出来的，不要凭记忆写。
  - 选项都写在 `config:` 下面。写在上一层会被悄悄忽略。
  - 同一个 id 已有条目时，直接改那一条，不要再加一条。
- DSH 自带功能的推荐设置在 [`docs/dsh-settings.patch.yml`](docs/dsh-settings.patch.yml)，用法相同。
- 没收录的：和本机环境绑定的配置（模型提供方、默认模型、MCP 连接）。里面有本机路径和密钥，不进公开仓库。

## 目录结构

```text
dsh-workbench-me/                 公开仓库，同时是 Pages 站点的根目录
├── README.md                     本文件，也是网页版的首页
├── _config.yml                   Pages 自带 Jekyll 的配置：站点标题和主题
├── indexes/                      索引源：一个文件就是一个「插件索引源」
│   ├── picks.json                我的推荐
│   └── favorites.json            我的收藏
├── plugin-notes/                 插件的说明，不是插件本身：一个插件一个目录，目录名就是包名
│   ├── dsh-context/
│   │   └── README.md             它做什么、固定版本、已知的坑、装完还要做。也是网页版的一页
│   ├── dsh-plugin-zn-agent-client/
│   │   ├── README.md
│   │   └── config.patch.yml      可选：推荐配置，能直接粘进 profile 的 cordis.patch.yml
├── tools/                        维护索引的两个脚本，只用 Node 自带的模块
│   ├── update-indexes.mjs        跟进每个插件的最新版本，改两个 JSON 和文档里的镜像
│   └── validate-indexes.mjs      用 DSH 官方校验器检查索引，在 Actions 的临时目录里跑
├── .github/
│   └── workflows/
│       └── update-indexes.yml    每天 8 点跑上面两个脚本，有更新就提交
└── docs/                         仓库自己的文档
    ├── DESIGN.md                 设计方案
    ├── design-overview.html      设计方案的一页图解
    ├── INDEX-FORMAT.md           索引格式速查
    └── dsh-settings.patch.yml    DSH 自带功能的推荐设置
```

DSH 会读的只有 `indexes/` 下的两个 JSON。`tools/` 和 `.github/` 是维护它们的，其余都是给人看的。

## 怎么加一个插件

1. 打开 `indexes/favorites.json`，在 `plugins` 数组末尾加一段。模板见 [`docs/INDEX-FORMAT.md`](docs/INDEX-FORMAT.md)。
2. 想推荐它，再把同一段原样复制到 `indexes/picks.json`。先收藏，后推荐。
3. 新建 `plugin-notes/<包名>/README.md`，把索引里的 `homepage` 指向它。目录名就是包名，带作用域的也要写全。
4. 有推荐配置，就在同目录加 `config.patch.yml`，并给索引里的插件加上 `has-config` 标签。
5. 提交。网页版和索引源都由 GitHub Pages 自动发布，不用额外操作。DSH 里等十几分钟就能看到（Pages 缓存 10 分钟，DSH 自己再缓存 10 分钟）。索引源如果用的是 jsDelivr 备用地址，最长要等 12 小时。
6. 版本号写当时的最新版就行。之后的升级由下面的自动流程跟进。

任何一处写错，DSH 会拒掉整个索引，并在「发现 → 管理索引源」里给出原因和出错的路径。

## 自动跟进新版本

GitHub Actions 每天 08:00（北京时间）跑一次「跟进插件新版本」，做四件事：

1. 读两个清单里的全部插件，查有没有新版本。npm 来源的看 npm registry 的 `latest`。git 来源的看它的 GitHub 仓库：最新的 release；没有 release，看最高的语义化版本 tag；都没有，看默认分支，要求 `package.json` 里的 `version` 比索引里的新。
2. 有新版本就改 `indexes/` 下的两个 JSON：`version`、`publishTimestamp`（npm 的取发布时间，git 的取提交时间）、git 来源的 `commit` 和图标地址、`engines.dsh`。只升不降。
3. 顺手改文档里的镜像：上面两张清单表，`plugin-notes/<包名>/README.md` 的「固定版本」「声明的 DSH 范围」两行。「验证环境」和「已知的坑」是人工记录，不动。
4. 用 DSH 官方校验器 `@deepseek-ai/dsh-plugin-market-index` 检查两个 JSON，通过了才提交到 `main`。校验不过就不提交。提交会触发 Pages 自带的构建，网页版和索引源随后更新。

要知道的：

- 想手动跑：仓库的 Actions 页 → 「跟进插件新版本」→ Run workflow。可以勾上「只检查，不改文件、不提交」先看结果，运行页上有一张每个插件的结果表。
- 没有新版本时什么都不提交。
- 某个插件查不到（仓库没了、npm 下架、API 额度用完）只在结果表里标「失败」，不影响其它插件；全部失败才算这次运行失败。
- 文档里的格式对不上（比如清单行被改过）时索引照常更新，运行日志里有一条警告，提醒手动改。
- 自动更新只跟版本号，不代表我在新版本上验证过。说明页的「验证环境」记录的仍是最后一次人工验证。
- 提交人是 `github-actions[bot]`。我自己的 git 来源插件要被跟进，在 GitHub 上发 release 或打 `vX.Y.Z` 的 tag 就行。
- GitHub 的定时任务常晚几分钟到半小时。仓库连续 60 天没有任何提交时，定时任务会被自动停用，要去 Actions 页面重新启用。

## 刻意不放的东西

- 没有 `package.json`，不声明 `dsh.bundle`。这个仓库不是插件。
- 没有依赖。`tools/` 下的两个脚本只用 Node 自带的模块；官方校验器只在 Actions 的临时目录里安装，仓库里没有 `node_modules`。
- 没有本地的构建步骤。`indexes/*.json` 就是源文件，直接手改。网页版由 GitHub Pages 自带的 Jekyll 渲染，配置只有 `_config.yml`。
- 没有密钥和本机路径。
- 没有第三方插件的代码或整份 README，只有链接和自己写的说明。图标也只引用 jsDelivr 上按版本固定的地址。

## 更多文档

- [设计方案](docs/DESIGN.md) · [一页图解](docs/design-overview.html)
- [索引格式速查](docs/INDEX-FORMAT.md)
