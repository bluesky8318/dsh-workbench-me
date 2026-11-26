# 索引格式速查（format 1）

适用于 DSH 0.2.2-rc.5。规则来自 DSH 自带文档 `docs/user/guide/plugin-market.md` 和官方校验库 `@deepseek-ai/dsh-plugin-market-index`。

## 一个索引源长什么样

```json
{
  "format": 1,
  "title": { "en": "My picks", "zh": "我的推荐" },
  "description": { "en": "…", "zh": "…" },
  "metadata": {
    "categories": { "<分类 id>": { "title": { "en": "…", "zh": "…" } } },
    "labels": { "<标签 id>": { "title": { "en": "…", "zh": "…" } } }
  },
  "plugins": [ { "…": "一个插件，见下" } ]
}
```

## 字段

| 层级 | 字段 | 必填 | 说明 |
|---|---|---|---|
| 索引 | `format` | 是 | 必须是 `1` |
| 索引 | `title` | 是 | 索引源的名字 |
| 索引 | `description` | 否 | |
| 索引 | `metadata.categories` | 否 | 分类 id → 标题 |
| 索引 | `metadata.labels` | 否 | 标签 id → 标题 |
| 索引 | `plugins` | 是 | 数组。数组顺序就是默认显示顺序 |
| 插件 | `name` | 是 | npm 包名（带 scope 也要写全）。同一个索引内不能重复 |
| 插件 | `title` / `description` | 否 | 没有标题时卡片直接显示包名 |
| 插件 | `icon` | 否 | 见下面「图标」 |
| 插件 | `author` | 否 | 显示用的作者名 |
| 插件 | `homepage` | 否 | 插件详情页上的主页链接（本仓库指向说明页） |
| 插件 | `repository.url` | 否 | 详情页上的「源代码」链接 |
| 插件 | `keywords` | 否 | 搜索会用到的词 |
| 插件 | `metadata.category` | 否 | 一个已声明的分类 id |
| 插件 | `metadata.labels` | 否 | 已声明的标签 id 数组 |
| 插件 | `versions` | 是 | 至少一个 |
| 版本 | `version` | 是 | 完整的 SemVer，不带 `v` |
| 版本 | `publishTimestamp` | 是 | Unix 时间，单位是秒 |
| 版本 | `source` | 是 | 见下面「两种来源」 |
| 版本 | `engines.dsh` | 否 | SemVer 范围。不写表示不限 |

- 文本字段（`title`、`description`、分类和标签的标题）可以是字符串，也可以是 `{"en": "…", "zh": "…"}`；对象形式必须包含 `en`。
- 不认识的字段会被忽略。但已知字段写错，DSH 会拒掉整个索引。

## 两种来源

npm 包：

```json
{ "version": "1.84.1", "publishTimestamp": 1795534482, "source": { "type": "npm" }, "engines": { "dsh": ">=0.2.2-rc.1" } }
```

GitHub 仓库（固定到提交）：

```json
{ "version": "0.3.0", "publishTimestamp": 1795100079, "source": { "type": "git", "url": "https://github.com/<owner>/<repo>", "commit": "<40 位提交号>" } }
```

- git 来源的 `url` 必须是 https，`commit` 必须是完整的 40 位提交号。插件在子目录时再加 `"path": "<目录>"`。
- 没发 npm 的插件只能用 git 来源。
- `engines.dsh` 照抄插件包里声明的范围（在 `engines.dsh` 或 `dsh.engines.dsh`）。

## 时间和版本号怎么查

- npm：`npm view <包名>@<版本> time --json`，取该版本的时间戳，换成秒。
- git：`git log -1 --format=%ct <提交号>`。
- 一个插件只列一个版本，DSH 卡片推荐的就是它。列了多个版本时，DSH 推荐其中最高的稳定版。

## 图标

三种写法：

1. 相对路径，如 `"icons/foo.svg"`。相对索引地址解析，适合自己放的图标。
2. https 绝对地址。
3. 内联 `data:` 地址，解码后不超过 32 KiB。

本仓库用第 2 种：jsDelivr 的地址，固定到版本或提交，例如
`https://cdn.jsdelivr.net/npm/dsh-context@0.87.1/icon.svg`。
raw.githubusercontent.com 把 SVG 当纯文本返回，相对路径的图标在那个渠道下不显示，所以没用第 1 种。

## 常见被拒原因

| 原因 | 例子 |
|---|---|
| `version` 不是完整 SemVer | `1.84`、`v1.0.1` |
| `publishTimestamp` 缺失，或不是整数秒 | 毫秒时间戳、日期字符串 |
| `source.type` 不对，或 git 来源缺字段 | `"type": "github"`、提交号只有 7 位 |
| `name` 重复 | 同一个索引里出现两次 |
| 本地化对象缺 `en` | 只有 `zh` |
| `format` 不是 `1` | |
| 缺 `title` 或 `plugins` | |

出错时在「发现 → 管理索引源」里，该来源下面会显示原因和出错的路径。

## 两个清单的关系

「我的推荐」一定是「我的收藏」的子集：进了推荐，就必须在收藏里。反过来不要求。

这条只靠文档约束，仓库里没有脚本检查。加插件时按这个顺序：

1. 先在 `indexes/favorites.json` 的 `plugins` 末尾加一段。
2. 想推荐它，再把同一段原样复制到 `indexes/picks.json`。
3. README 里的两张清单表各改各的。

两个容易出错的地方：

- 每个索引文件自成一体。插件用到的 `category` 和 `labels`，必须声明在同一个文件的 `metadata` 里，否则整个文件被拒。现在两个文件声明的是同一套分类和标签，原样复制即可。
- 不排序、不搜索时，`plugins` 数组的顺序就是「发现」页里的顺序。收藏清单里，推荐的那几个排在前面。

## 索引地址的硬规则

- 必须是 http 或 https 的绝对地址，不能带用户名、密码或 `#` 片段。
- 必须直接返回 2xx，不能跳转。301 也不行。
- 文件名和扩展名随意（`picks.json` 可以），用起来以后不要改。
- 地址一旦加进 DSH 就按 profile 保存，换 profile 或换机器要重新添加。
