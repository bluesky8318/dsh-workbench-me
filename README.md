# dsh-workbench-me

这不是插件，是我的 DSH（DeepSeek Harness）插件清单与配置。

「我的推荐」「我的收藏」是两个**插件索引源**。在 DSH「插件 → 发现」里添加地址，就能把插件一个个点着装回来。每个插件另有一页说明：它是做什么的、我固定在哪个版本、已知的坑、推荐配置。

网页版：<https://blog.zeronote.org.cn/dsh-workbench-me/>。GitHub Pages 把仓库里的 Markdown 直接渲染成网页，和这里的内容是同一份。

## 索引源地址

DSH → 插件 → 发现 → 添加索引源，粘贴地址。看不到「发现」页时，先在「插件 → 实验性插件」里打开「自定义插件索引」。

| 清单 | 地址（jsDelivr 镜像） | 本机实测（2026-11-26） |
| --- | --- | --- |
| 我的推荐 | `https://cdn.jsdelivr.net/gh/bluesky8318/dsh-workbench-me@main/indexes/picks.json` | 200，0 跳转，0.6 到 1.9 s |
| 我的收藏 | `https://cdn.jsdelivr.net/gh/bluesky8318/dsh-workbench-me@main/indexes/favorites.json` | 200，0 跳转，0.6 到 1.9 s |

在浏览器里打开这两个地址，看到的是以 `"format": 1` 开头的 JSON，和仓库 `indexes/` 里的文件逐字节相同。

jsDelivr 打不开时，换 GitHub Pages 的地址，文件是同一份：

| 清单 | 备用地址 |
| --- | --- |
| 我的推荐 | `https://blog.zeronote.org.cn/dsh-workbench-me/indexes/picks.json` |
| 我的收藏 | `https://blog.zeronote.org.cn/dsh-workbench-me/indexes/favorites.json` |

注意：

- 加进 DSH 的只有「索引源地址」表里的两个地址。一个清单加一个就够。
- Pages 为什么只做备用：它在本机时好时坏。同一个 IP 上，`github.io` 域名能通，自定义域名 `blog.zeronote.org.cn` 会在连接后 5 秒被掐断，博客首页也一样。多半是本机代理对这个域名的分流规则导致的，换一个网络环境可能相反。两个地址都留着，哪个通用哪个。
- 索引地址必须直接返回 2xx，不能跳转。`bluesky8318.github.io/...` 会 301，不要用。
- 提交后 Pages 约 10 分钟内生效，DSH 自己还会再缓存 10 分钟。
- 索引源按 profile 保存。新建 profile 或换机器，要重新添加。

### 刷新 jsDelivr 缓存（可选）

jsDelivr 是镜像，有缓存，提交后最迟 12 小时生效（响应头 `s-maxage=43200`）。等不及时就手动刷新：把索引地址里的 `cdn.jsdelivr.net` 换成 `purge.jsdelivr.net`，其余不变，在浏览器里打开。

刷新地址返回的是一小段执行结果，`"status": "finished"` 表示缓存已清。它不是索引内容，不能加进 DSH。

## 新机恢复

1. 装 DSH，打开「自定义插件索引」实验性插件。
2. 在「发现」页添加上面两个地址。
3. 在「我的推荐」里逐个安装。点开插件详情，主页链接就是说明页；有推荐配置的，按说明贴回 profile。

## 清单

两个清单都锁定版本：每个插件只列一个版本，DSH 卡片推荐的就是它。想升级，改 JSON 里的 `version` 和 `publishTimestamp`。

**收藏是全集，推荐是子集。** 进了「我的推荐」的插件，一定也在「我的收藏」里；反过来不要求。这条只靠文档约束，仓库里没有脚本检查。

### 我的推荐（`indexes/picks.json`）

| 插件 | 固定版本 | 它做什么 | 推荐配置 |
| --- | --- | --- | --- |
| [dshmarket](plugin-notes/dshmarket/) | 1.84.1 | 可视化插件市场 | 无 |
| [billion-context](plugin-notes/billion-context/) | 0.1.216 | 上下文压缩 | 无 |
| [dsh-context](plugin-notes/dsh-context/) | 0.87.1 | 上下文面板 | 无 |
| [dsh-prompt](plugin-notes/dsh-prompt/) | 0.4.41 | Prompt 工具箱 | 无 |
| [dsh-plugin-zn-agent-client](plugin-notes/dsh-plugin-zn-agent-client/) | 0.3.0 | ACP 调用本机 CLI agent | [有](plugin-notes/dsh-plugin-zn-agent-client/config.patch.yml) |
| [dsh-better-sidebar](plugin-notes/dsh-better-sidebar/) | 0.33.0 | 更好的侧栏 | 无 |
| [dsh-herdr](plugin-notes/dsh-herdr/) | 0.1.0 | Herdr 终端 | 无 |
| [@michengai/dsh-btw](plugin-notes/@michengai/dsh-btw/) | 1.4.3 | 旁问 | 无 |

### 我的收藏（`indexes/favorites.json`）

| 插件 | 固定版本 | 它做什么 | 推荐配置 |
| --- | --- | --- | --- |
| [dshmarket](plugin-notes/dshmarket/) | 1.84.1 | 可视化插件市场 | 无 |
| [billion-context](plugin-notes/billion-context/) | 0.1.216 | 上下文压缩 | 无 |
| [dsh-context](plugin-notes/dsh-context/) | 0.87.1 | 上下文面板 | 无 |
| [dsh-prompt](plugin-notes/dsh-prompt/) | 0.4.41 | Prompt 工具箱 | 无 |
| [dsh-plugin-zn-agent-client](plugin-notes/dsh-plugin-zn-agent-client/) | 0.3.0 | ACP 调用本机 CLI agent | [有](plugin-notes/dsh-plugin-zn-agent-client/config.patch.yml) |
| [dsh-better-sidebar](plugin-notes/dsh-better-sidebar/) | 0.33.0 | 更好的侧栏 | 无 |
| [dsh-herdr](plugin-notes/dsh-herdr/) | 0.1.0 | Herdr 终端 | 无 |
| [@michengai/dsh-btw](plugin-notes/@michengai/dsh-btw/) | 1.4.3 | 旁问 | 无 |
| [@michengai/dsh-skills-manager](plugin-notes/@michengai/dsh-skills-manager/) | 1.5.5 | Skills 管理器 | [有](plugin-notes/@michengai/dsh-skills-manager/config.patch.yml) |
| [@michengai/dsh-archive-manager](plugin-notes/@michengai/dsh-archive-manager/) | 1.5.0 | 会话归档管理 | 无 |
| [@getnote/dsh-plugin](plugin-notes/@getnote/dsh-plugin/) | 0.2.0 | 得到大脑笔记 | 无 |
| [ds-bot](plugin-notes/ds-bot/) | 0.3.10 | 常驻 Bot 团队 | 无 |
| [dsh-guizang-design](plugin-notes/dsh-guizang-design/) | 0.1.4 | 歸藏设计 | 无 |
| [dsh-media-desk](plugin-notes/dsh-media-desk/) | 2.7.2 | 新媒体创作台 | 无 |
| [dsh-obsidian-bridge](plugin-notes/dsh-obsidian-bridge/) | 0.1.18 | Obsidian 库工作台 | 无 |
| [dsh-plugin-documd](plugin-notes/dsh-plugin-documd/) | 1.0.1 | docu.md 文件预览 | 无 |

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
│   └── dsh-plugin-zn-agent-client/
│       ├── README.md
│       └── config.patch.yml      可选：推荐配置，能直接粘进 profile 的 cordis.patch.yml
└── docs/                         仓库自己的文档
    ├── DESIGN.md                 设计方案
    ├── design-overview.html      设计方案的一页图解
    ├── INDEX-FORMAT.md           索引格式速查
    └── dsh-settings.patch.yml    DSH 自带功能的推荐设置
```

DSH 会读的只有 `indexes/` 下的两个 JSON。其余都是给人看的。

## 怎么加一个插件

1. 打开 `indexes/favorites.json`，在 `plugins` 数组末尾加一段。模板见 [`docs/INDEX-FORMAT.md`](docs/INDEX-FORMAT.md)。
2. 想推荐它，再把同一段原样复制到 `indexes/picks.json`。先收藏，后推荐。
3. 新建 `plugin-notes/<包名>/README.md`，把索引里的 `homepage` 指向它。目录名就是包名，带作用域的也要写全。
4. 有推荐配置，就在同目录加 `config.patch.yml`，并给索引里的插件加上 `has-config` 标签。
5. 提交。网页版由 GitHub Pages 自动渲染，不用额外操作。等缓存过期，DSH 里就能看到。

任何一处写错，DSH 会拒掉整个索引，并在「发现 → 管理索引源」里给出原因和出错的路径。

## 刻意不放的东西

- 没有 `package.json`，不声明 `dsh.bundle`。这个仓库不是插件。
- 没有本地的构建步骤。`indexes/*.json` 就是源文件，直接手改。网页版由 GitHub Pages 自带的 Jekyll 渲染，配置只有 `_config.yml`。
- 没有密钥和本机路径。
- 没有第三方插件的代码或整份 README，只有链接和自己写的说明。图标也只引用 jsDelivr 上按版本固定的地址。

## 更多文档

- [设计方案](docs/DESIGN.md) · [一页图解](docs/design-overview.html)
- [索引格式速查](docs/INDEX-FORMAT.md)
