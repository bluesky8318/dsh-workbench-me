# docu.md 文件预览（`dsh-plugin-documd`）

右侧栏文件预览：在沙箱 iframe 里用 docu.md 引擎渲染 Markdown 和代码。

| | |
|---|---|
| 清单 | 「我的收藏」 |
| 固定版本 | `1.1.0` · GitHub 仓库，固定到提交 `bc00e45`（标签 `v1.1.0`） |
| 仓库 | https://github.com/bluesky8318/dsh-plugin-documd |
| 许可证 | GPL-3.0-only |
| 声明的 DSH 范围 | `>=0.2.1-rc.5` |
| 验证环境 | DSH 0.2.2-rc.5 · 2026-11-26 |
| 我 profile 里的状态 | 已启用 |

## 它做什么

Right-sidebar file preview for DeepSeek Harness (dsh), rendering Markdown and code with the docu.md engine inside a sandboxed iframe.

我自己写的插件。

## 推荐配置

暂无。我的 profile 里没有它的配置行。

## 已知的坑

- 没有发 npm，索引里是 git 来源（固定到提交）。

## 备注

- 1.0.x 只声明了 `engines.node`，没有 DSH 版本范围，当时我的 profile 里给 `dsh-plugin-documd@1.0.0` 加过版本豁免（只对 DSH 0.2.2-rc.1 生效，不随升级继承）。1.1.0 起包里声明了 `engines.dsh: >=0.2.1-rc.5`（开放范围，无上界）。

## 装完还要做

无。
