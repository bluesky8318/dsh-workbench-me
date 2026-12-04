# dsh-workbench-me —— 我的 DSH 工作台 · 设计与落地记录

> v1.0 · 2026-11-26 · 依据本机 DSH 0.2.2-rc.5 的文档和实测 · 状态：**已建仓并上线** · 仓库：<https://github.com/bluesky8318/dsh-workbench-me>

## 0. 一句话

一个公开仓库，放几个 DSH 插件索引源。每个索引源就是「插件 → 发现」里的一个「插件索引源」地址。每个插件另有一页说明，写清楚它是做什么的、我固定在哪个版本、已知的坑、推荐配置。

它解决两件事：

- 插件卸载后想装回来，找不到当时装的是哪一个、哪个版本。
- 新装 DSH 时，收藏过的好插件想不起来都有哪些。

## 1. 用起来只有三步

1. 在 DSH「发现」页添加索引源地址（地址见 [README](../README.md)）。
2. 想装哪个点哪个。DSH 按索引里写明的版本安装。
3. 想知道为什么装它、装完怎么配，点卡片上的主页链接，进到这个仓库的说明页。

要收一个新插件：在对应的 JSON 里加一段，再建一页说明，提交。

## 2. 仓库结构

```text
dsh-workbench-me/                 公开仓库，同时是 Pages 站点的根目录
├── README.md                     索引源地址、新机恢复、两张清单。也是网页版的首页
├── _config.yml                   Pages 自带 Jekyll 的配置：站点标题和主题
├── indexes/                      索引源：一个文件就是一个「插件索引源」
│   ├── picks.json                我的推荐
│   └── favorites.json            我的收藏
├── plugin-notes/                 插件的说明，不是插件本身。一个插件一个目录，目录名就是包名
│   ├── dsh-context/
│   │   └── README.md             同时渲染成网页版的一页
│   └── dsh-plugin-zn-agent-client/
│       ├── README.md
│       └── config.patch.yml      可选：推荐配置，能直接粘进 profile
└── docs/                         仓库自己的文档
    ├── DESIGN.md                 本文
    ├── design-overview.html      本文的一页图解
    ├── INDEX-FORMAT.md           索引格式速查
    └── dsh-settings.patch.yml    DSH 自带功能的推荐设置
```

原则：DSH 会读的只有 `indexes/` 下的 JSON。其余都是给人看的。根目录不再增加文件，内容只往 `indexes/`、`plugin-notes/`、`docs/` 里长。

### 2.1 每个路径放什么

| 路径 | 放什么 | 什么时候改 |
| --- | --- | --- |
| `indexes/picks.json` | 我的推荐：9 个插件，各一个版本 | 收进或移出一个插件；升级固定版本 |
| `indexes/favorites.json` | 我的收藏：17 个插件，各一个版本 | 同上 |
| `plugin-notes/<包名>/README.md` | 它做什么、固定版本、已知的坑、装完还要做 | 收录时；用出新体会时 |
| `plugin-notes/<包名>/config.patch.yml` | 可选。能直接粘进 profile 的推荐配置 | 推荐配置变了时 |
| `docs/dsh-settings.patch.yml` | DSH 自带界面的推荐设置 | 设置变了时 |
| `docs/INDEX-FORMAT.md` | 字段表、两种来源的模板、常见被拒原因 | DSH 改索引格式时 |
| `_config.yml` | Pages 自带 Jekyll 的配置：站点标题、主题。网页版靠它 | 换主题时 |

### 2.2 这些文件怎么串起来

- 索引里的 `homepage` 指向 `plugin-notes/<包名>/README.md` 在 GitHub 上的页面。DSH 详情页的「主页」就是它。
- 说明页里写「推荐配置」。同目录的 `config.patch.yml` 是能直接粘贴的那一份。
- `config.patch.yml` 粘进 `~/.dsh/profiles/<profile>/cordis.patch.yml`。
- 详情页里的长文不是我们写的。DSH 按索引里那一个版本，自己从 npm CDN 或 GitHub 仓库读插件包里的 README。
- 卡片图标用绝对地址，指向 jsDelivr 上按版本固定的插件自带图标。

### 2.3 命名规则

- 索引文件名随意，DSH 只看地址。用上以后不要再改名，否则每台机器都要重新添加。
- `plugin-notes/` 下的目录名就是包名，一个字符不差。带作用域的照写，例如 `plugin-notes/@michengai/dsh-btw/`。
- 新增一个清单：新增一个 `indexes/<清单名>.json`，并在 README 登记地址。
- 链接一律用 `blob` 页面地址，不用 raw 地址。

### 2.4 两个目录名的理由

- `indexes/`：DSH 自己的叫法是「索引源」，配置项也叫 `indexes`。
- `plugin-notes/`：里面是说明、已知的坑、推荐配置，没有插件代码。没有简写成 `notes/`，是为了和 `docs/` 区分开。

### 2.5 刻意不放的东西

- 没有 `package.json`，不声明 `dsh.bundle`。这个仓库不是插件。
- 没有本地的构建步骤，没有 `dist/`。`indexes/*.json` 就是源文件，直接手改。网页版由 GitHub Pages 自带的 Jekyll 渲染。
- 没有密钥和本机路径。仓库是公开的，Pages 还会把整个仓库发布出去。
- 没有第三方插件的代码、整份 README 或图标文件。只放链接和自己写的说明。
- 2026-12-04 起多了 `tools/` 和 `.github/`：两个只用 Node 自带模块的脚本和定时任务，用来跟进插件的新版本。仍然没有 `package.json`、依赖和构建步骤。见第 12 节。

### 2.6 方案怎么演变到这一步

| 版本 | 改了什么 | 原因 |
| --- | --- | --- |
| v0.1 到 v0.3 | 仓库里放 YAML，用脚本生成 `index.json` | 想让清单和配置有结构。但多出一层流水线，不看文档就看不懂仓库 |
| v0.4 | 去掉 YAML、生成器和构建，直接手写 JSON | 收藏只是「发现」页里的几个索引源，越直接越好 |
| v0.5 | 根目录放 `picks.json`、`favorites.json`，说明页放 `plugins/` | 过渡版本 |
| v0.6 | 索引移进 `indexes/`；`plugins/` 改名 `plugin-notes/` | 清单会越来越多，不该堆在根目录；`plugins/` 放的是描述，不是插件 |

仓库名的候选过程：`dsh-shelf`（npm 上已被占用）→ `dsh-plugin-lists` → 定名 `dsh-workbench-me`。名字里带「workbench」的 DSH 项目多数是可安装的界面插件，所以 README 首行写明「这不是插件」。

## 3. 一个索引源长什么样

`indexes/picks.json` 的骨架，节选一条真实的插件，省略了 `metadata` 分组和部分字段。完整字段见 [INDEX-FORMAT.md](INDEX-FORMAT.md)。

```json
{
  "format": 1,
  "title": { "en": "My picks", "zh": "我的推荐" },
  "plugins": [
    {
      "name": "dsh-context",
      "icon": "https://cdn.jsdelivr.net/npm/dsh-context@0.87.1/icon.svg",
      "homepage": "https://github.com/bluesky8318/dsh-workbench-me/blob/main/plugin-notes/dsh-context/README.md",
      "repository": { "url": "https://github.com/bowenliang123/dsh-context" },
      "metadata": { "category": "context" },
      "versions": [
        {
          "version": "0.87.1",
          "publishTimestamp": 1795371681,
          "source": { "type": "npm" },
          "engines": { "dsh": ">=0.2.0-rc.2 || >=0.2.1-rc.2 || >=0.2.2-rc.1" }
        }
      ]
    }
  ]
}
```

没发布到 npm 的插件用 git 来源。下面是 `favorites.json` 里 `dsh-plugin-documd` 的 `versions`：

```json
"versions": [
  {
    "version": "1.0.1",
    "publishTimestamp": 1794066017,
    "source": {
      "type": "git",
      "url": "https://github.com/bluesky8318/dsh-plugin-documd",
      "commit": "7c58e364b90f40739ef191e677f6f502e3abbd59"
    }
  }
]
```

## 4. 一个插件目录长什么样

以 `plugin-notes/dsh-plugin-zn-agent-client/` 为例。`README.md` 的结构：

```text
# ACP 调用本机 CLI agent（`dsh-plugin-zn-agent-client`）      名称，加一句话
清单、固定版本、仓库、主页、许可证、DSH 范围、我 profile 里的状态   一张表
## 它做什么
## 推荐配置                          没有推荐配置就不写这一节
## 已知的坑
## 装完还要做                        没有就不写
```

同目录的 `config.patch.yml`，开头几行：

```yaml
# dsh-plugin-zn-agent-client 0.3.0 的推荐配置
# 抄自我的 profile desktop（DSH 0.2.2-rc.5，2026-11-26）。
# 用法：把下面这个条目追加到 ~/.dsh/profiles/<profile>/cordis.patch.yml 的数组末尾。
- id: dsh-plugin-zn-agent-client
  config:
    defaultAgent: qoder
    autoAllowPermissions: true
    logEvents: false
```

规则：

- `id` 必须和 DSH 配置树里的条目 id 一致。片段都从 profile 里抄，不凭记忆写。
- 选项都放在 `config:` 下面。写在上一层会被悄悄忽略。
- 不放密钥。需要密钥的配置，只写做法。
- 装完还要做的事（批准构建脚本、放行版本等）写在 README，不写进 patch。
- 没有推荐配置的插件，目录里只有 `README.md`。

## 5. 地址

2026-11-26 建仓后在本机实测了两轮，下午四点四十和四点五十。本机走代理，不代表国内直连。

| 渠道 | 地址 | 实测 | 结论 |
| --- | --- | --- | --- |
| jsDelivr 镜像 | `https://cdn.jsdelivr.net/gh/bluesky8318/dsh-workbench-me@main/indexes/<清单>.json` | 两轮都是 200，0 跳转。0.6 到 1.9 秒，12 次全通 | 备用（2026-12-03 起）。`@main` 有缓存，手动清也清不干净 |
| GitHub Pages | `https://blog.zeronote.org.cn/dsh-workbench-me/indexes/<清单>.json` | 第一轮 200，0 跳转，1.8 到 7.2 秒。第二轮 12 次全断：连上后 5 秒被掐断。2026-12-03 复测 200，0 跳转，1.2 到 4.5 秒 | 主用（2026-12-03 起） |
| raw.githubusercontent.com | `https://raw.githubusercontent.com/bluesky8318/dsh-workbench-me/main/indexes/<清单>.json` | 200，0 跳转，0.6 到 1.1 秒 | 可用。国内直连差 |
| `bluesky8318.github.io` | Pages 默认域名 | 301 到自定义域 | 不可用 |
| unpkg、npmmirror 文件接口 | npm 包镜像 | 302 | 不可用 |

说明：

- **Pages 为什么时好时坏。** 排查结果：域名的 DNS 正常（`blog.zeronote.org.cn` 是 `bluesky8318.github.io` 的别名）。连同一个 Pages IP，带 `github.io` 域名能通，带自定义域名就被掐断，博客首页同样打不开。HTTP 和 HTTPS 都一样。差别只在域名，多半是本机代理按域名分流，把这个域名走了直连。这是推断，没有改代理和 Pages 配置去验证。换一个网络环境可能相反，所以当时 Pages 地址留着当备用。2026-12-03 复测是通的，改成 Pages 主用、jsDelivr 备用。
- **jsDelivr 的代价是缓存，而且清不干净。** 边缘缓存最长 12 小时（响应头 `s-maxage=43200`），浏览器还会缓存 7 天（`max-age=604800`）。`purge.jsdelivr.net` 返回 `status: finished` 只说明请求被受理。2026-12-03 实测：提交 `1319d11` 推上去之后清了两次，5 个节点里 `gcore`、`originfastly` 变了，`cdn`、`fastly`、`testingcf` 一个多小时后还是旧文件。`fastly` 的响应头是 `x-cache: MISS, HIT`，上一层还留着旧副本。同一个地址，不同节点内容不一样，只能等 12 小时自然过期。这个索引的用途恰恰是通知新版本，所以改回 Pages 主用。按提交号固定的 jsDelivr 地址不受影响，图标用的就是这种。这个地址返回的是刷新结果，不是索引内容，不能当索引源。README 初版把它和索引地址并列成两条，点开后容易被误认成索引内容，所以改成了单独一节。
- 账号的用户站绑了自定义域，所以默认域名会 301。DSH 拒绝重定向。
- [GitHub 文档](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages)写明：用户站设了自定义域，同账号的项目站也挂在这个域下。建仓前两个 2013 年的老项目站返回「Site not found」，所以当时没有把 Pages 当作唯一地址。
- Pages 的缓存是 600 秒，DSH 自己再缓存 10 分钟。
- **网页版也走 Pages。** <https://blog.zeronote.org.cn/dsh-workbench-me/> 是 README 渲染出的首页，17 个说明页和 `docs/` 一并渲染。`indexes/*.json` 不经渲染，原样发布。做这件事的是 Pages 默认开着的几个 Jekyll 插件：没有 front matter 的 Markdown 也渲染，`README.md` 自动当目录首页，相对链接里的 `.md` 改写成 `.html`，标题取自第一个标题。仓库里只需要 `_config.yml`。
- 索引源按 profile 保存。新建 profile 或换机器，要重新添加。

## 6. 写索引要知道的规则

1. 一个文件就是一个索引源。任何一处不合规，DSH 拒掉整个文件，并在「发现 → 管理索引源」里给出原因和出错路径。
2. 地址必须直接返回 2xx，不能重定向。要写到 `.json` 文件本身，目录地址不行。
3. 索引源按 profile 保存，不是全局。
4. 详情页的长文来自插件包自带的 README。索引里只有 `description`、`homepage`、`repository` 是我们自己写的。
5. 索引只决定装哪个版本。装好以后的更新提示来自 npm。
6. 不声明 `dsh.bundle`。README 首行写明「这不是插件」。
7. 文件名随意，连扩展名都不要求。`index.json` 只是输入框里的示例。这一点对照本机安装的 DSH 0.2.2-rc.5 代码确认过。
8. 地址一旦用上就别改。改名等于换了一个索引源。
9. 推荐是收藏的子集。只写进文档，不做脚本检查。加插件先收藏，再决定要不要推荐。

## 7. 现有插件归类

两个清单都锁定版本，每个插件只列一个版本。归类已按此落地，还可以调整。

收藏是全集，共 17 个。推荐是其中实际在用的 9 个，同一段在两个文件里各有一份。

| 清单 | 插件 | 固定版本 | 来源 |
| --- | --- | --- | --- |
| 推荐、收藏 | dshmarket | 1.86.0 | npm |
| 推荐、收藏 | billion-context | 0.1.218 | npm |
| 推荐、收藏 | dsh-context | 0.90.1 | npm |
| 推荐、收藏 | dsh-prompt | 0.4.41 | npm |
| 推荐、收藏 | dsh-plugin-zn-agent-client | 0.3.0 | git，我自己的仓库 |
| 推荐、收藏 | dsh-better-sidebar | 0.33.0 | npm |
| 推荐、收藏 | dsh-herdr | 0.1.0 | git |
| 推荐、收藏 | @michengai/dsh-btw | 1.4.4 | npm |
| 收藏 | @michengai/dsh-skills-manager | 1.5.7 | npm |
| 收藏 | @michengai/dsh-archive-manager | 1.5.1 | npm |
| 收藏 | @getnote/dsh-plugin | 0.3.0 | npm |
| 收藏 | ds-bot | 0.4.5 | npm |
| 收藏 | dsh-guizang-design | 0.1.4 | npm |
| 收藏 | dsh-media-desk | 2.7.2 | npm |
| 收藏 | dsh-obsidian-bridge | 0.1.18 | npm |
| 收藏 | dsh-plugin-zn-documd | 2.0.0 | git，我自己的仓库 |
| 推荐、收藏 | dsh-mobile-plugin | 0.5.159 | npm |

有推荐配置的三个：`dsh-plugin-zn-agent-client`、`@michengai/dsh-skills-manager`（禁用条目）、DSH 自带界面（`docs/dsh-settings.patch.yml`）。

## 8. 可选的小工具

- **提交时校验。** 2026-12-04 起有了：`tools/validate-indexes.mjs` 用官方校验器 `@deepseek-ai/dsh-plugin-market-index` 跑 `parseMarketIndex`，放在自动更新流程的最后一步，校验不过就不提交。平时手动提交不跑，要用的话在校验器装好的目录里运行它。
- **从 profile 导入初稿。** 这次用一次性脚本从本机 profile 生成了初稿，脚本没有入库。当时的原因见 2.5：仓库不放工具。
- **把配置做成可直接安装的配置包。** 等粘贴方式用出问题再说。

## 9. 对现有 GitHub 配置的影响

没有影响。

- 只新增一个仓库和它自己的 Pages 开关。不碰现有的仓库、全局 git 配置和 gh 登录。
- 不要往这个仓库放 `CNAME` 文件。它是唯一可能影响博客域名的东西。
- 提交邮箱和其它仓库一样，公开可见。新仓库用 `main` 分支。

## 10. 落地记录（2026-11-26）

做了什么：

- 建仓 `bluesky8318/dsh-workbench-me`，公开，`main` 分支。本地克隆在工作区目录下，和其它仓库并列。
- 首个提交 `c38baf1`：两个索引、16 个说明页、2 个配置片段、`INDEX-FORMAT.md`、`dsh-settings.patch.yml`。随后加入 README 和本文。
- 网页版：去掉 `.nojekyll` 和跳转页 `index.html`，加 `_config.yml`，交给 Pages 自带的 Jekyll 渲染。
- 收藏清单改成全集：两个清单去重后合并进 `favorites.json`，共 16 个，推荐的那几个排在前面。推荐清单没动。约定「推荐是收藏的子集」，只写进文档。
- Pages：Deploy from a branch，`main` 的根目录，证书已签发。随后打开了「Enforce HTTPS」，站内回首页的链接才是 https。

验证过什么：

- 官方校验器 `@deepseek-ai/dsh-plugin-market-index@0.2.1-alpha.4`：`parseMarketIndex` 对两个文件都通过。Pages、jsDelivr、raw 三种地址各跑了一遍。
- 安装目标：npm 来源得到 `name@version`，git 来源得到 `git+https://github.com/<owner>/<repo>.git#<commit>`。
- 11 个图标地址、17 个说明页链接都能打开。
- Pages 上的两个文件和仓库里的逐字节一致（第一轮实测）。Pages 构建状态是 `built`，对应最新提交。
- 网页版：Pages 的 Jekyll 构建成功。首页、说明页和 `docs/` 都是渲染好的 HTML，标题取自各页第一个标题，每页有回首页的链接。`indexes/*.json` 不经渲染，和仓库里的逐字节一致。
- jsDelivr 镜像上的 README 和索引已是最新提交的内容。`purge.jsdelivr.net` 刷新缓存的接口可用。

还没做的：

1. 在 DSH「发现」页添加两个地址，并挑一个插件卸载再装回，走一遍流程。
2. 确认 17 个插件的归类。
3. 说明页现在以基础说明为主。「我的心得」用到再补。

## 11. 变更记录（2026-12-03）

- 索引同步到本机在用的版本（提交 `1319d11`）：`dsh-plugin-documd` 1.0.1 → 1.1.0（git，提交 `bc00e45`，声明了 `engines.dsh: >=0.2.1-rc.5`）；8 个 npm 插件跟进到 npm 最新版，和本机装的一致。`dsh-plugin-zn-agent-client` 没变。两个索引用本机 DSH 0.2.2-rc.5 自带的 `parseMarketIndex` 校验通过。
- 索引源主地址改回 Pages，jsDelivr 降为备用。原因见第 5 节「jsDelivr 的代价是缓存」：`@main` 在提交后一个多小时还是一半节点旧、一半新，purge 两次没清干净，浏览器还会缓存 7 天。Pages 当天复测：200，0 跳转，1.2 到 4.5 秒，提交后 32 秒构建完成，两个文件和仓库逐字节一致。
- 已经加过 jsDelivr 地址的 DSH profile，要在「发现 → 管理索引源」里换成 Pages 的地址。索引源按 profile 保存，这一步只能手动做。

## 12. 变更记录（2026-12-04）

- 加了自动跟进新版本的流程：`.github/workflows/update-indexes.yml` 每天 UTC 0 点（北京时间 8 点）跑 `tools/update-indexes.mjs`。npm 来源看 registry 的 `latest`，git 来源看 GitHub 的最新 release、最高的 tag 或默认分支，只升不降。有更新就改两个 JSON 和文档里的镜像（README 清单表、说明页的「固定版本」「声明的 DSH 范围」），用官方校验器 `@0.2.2-rc.5` 检查后以 `github-actions[bot]` 的身份提交。提交会触发 Pages 自带的构建流程（实测用 `GITHUB_TOKEN` 推的提交也会触发），所以平时不用手动请求构建；手动运行时可以勾 `rebuild_pages` 强制重建一次。
- 为什么改主意放了工具：手动同步过一轮（第 11 节）之后，第二天就有两个 npm 插件又发了新版。`indexes/*.json` 仍然可以直接手改，脚本只是省掉每天去 16 个地方看一遍。
- 脚本的边界：不验证新版本能不能用；「验证环境」「已知的坑」不动；文档格式对不上时只警告。GitHub 定时任务在仓库 60 天没有提交后会被停用。
- 第一次真实运行（2026-12-04 11:16，手动触发）：查出 `@getnote/dsh-plugin` 0.3.0 → 0.4.0、`ds-bot` 0.4.5 → 0.4.6，校验通过后提交 `b5d37b0`（4 个文件，8 行），41 秒后 Pages 构建完成，线上两个 JSON 和仓库逐字节一致，网页版的清单表和说明页同步更新。
- 新增插件 `dsh-mobile-plugin`（AI-HUB 移动端插件）：本机 2026-12-04 装上并启用，索引固定 `0.5.159`（npm，`engines.dsh: >=0.2.0-0`），同时进了推荐和收藏，归类放在 agent。npm 上当天已有 0.5.160；插件自己默认会自动更新，所以本机装的版本可能比索引新。
- `dsh-plugin-documd` 1.1.0 改名为 `dsh-plugin-zn-documd` 2.0.0，显示名改为「Zn docu.md 预览」，GitHub 仓库同步改为 `bluesky8318/dsh-plugin-zn-documd`。收藏索引固定提交 `755a344`，说明页目录同步改名。包名也是 Cordis 配置 id，旧配置不会自动迁移；旧 localStorage 键、路由和 kind 保持兼容。
