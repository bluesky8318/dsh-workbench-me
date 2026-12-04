# Zn docu.md 预览（`dsh-plugin-zn-documd`）

在会话视图或右侧栏预览文件：用 docu.md 引擎渲染 Markdown、代码与图表。

| | |
|---|---|
| 清单 | 「我的收藏」 |
| 固定版本 | `2.0.0` · GitHub 仓库，固定到提交 `755a344`（标签 `v2.0.0`） |
| 仓库 | https://github.com/bluesky8318/dsh-plugin-zn-documd |
| 许可证 | GPL-3.0-only |
| 声明的 DSH 范围 | `>=0.2.1-rc.5` |
| 验证环境 | 1.1.0：DSH 0.2.2-rc.5 · 2026-11-26；2.0.0：2026-12-04 发布检查 |
| 我 profile 里的状态 | desktop 已启用 |

## 它做什么

File preview for DeepSeek Harness (dsh), rendering Markdown, code and diagrams with the docu.md engine in the conversation view or right sidebar.

我自己写的插件。2.0.0 起包名和仓库名改为 `dsh-plugin-zn-documd`，中文显示名改为「Zn docu.md 预览」；界面入口里的 docu.md 仍指渲染引擎。

## 推荐配置

没有单独的推荐配置片段。我的 desktop 当前使用 `mode: auto`、`surface: conversation`、`priority: extension`；新安装保持默认 `manual` 也可以，按需修改即可。

## 已知的坑

- 没有发 npm，索引里是 git 来源（固定到提交）。
- 2.0.0 改的是插件身份，不是渲染引擎。包名同时是 Cordis 配置 id，所以旧包不会原位升级，也不会自动迁移自定义配置。
- `/docu-preview` 路由、`documd` 系列 kind 和原 localStorage 键保留，最近打开记录与预览方式选择不受改名影响。

## 从 1.x 升级

先记录旧设置卡片里的自定义值，再执行：

```sh
dsh plugin --profile desktop remove dsh-plugin-documd
dsh plugin --profile desktop add github:bluesky8318/dsh-plugin-zn-documd#v2.0.0
```

然后在 **设置 → 插件 → Zn docu.md 预览** 里手动恢复原值。配置键不变，例如 `auto / conversation / extension` 仍选同一组值。

## 备注

- 1.0.x 只声明了 `engines.node`，没有 DSH 版本范围，当时我的 profile 里给 `dsh-plugin-documd@1.0.0` 加过版本豁免（只对 DSH 0.2.2-rc.1 生效，不随升级继承）。1.1.0 起包里声明了 `engines.dsh: >=0.2.1-rc.5`（开放范围，无上界）。

## 装完还要做

全新安装无额外步骤；从 1.x 升级按上面的迁移步骤执行。
