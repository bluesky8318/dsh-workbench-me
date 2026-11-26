# Herdr 终端（`dsh-herdr`）

在 DSH 侧栏嵌入 Herdr 终端，并通过宿主 PTY 服务自动连接远程 Herdr 会话。

| | |
|---|---|
| 清单 | 「我的推荐」 |
| 固定版本 | `0.1.0` · GitHub 仓库，固定到提交 `e58f267` |
| 仓库 | https://github.com/kilbertert/dsh-herdr |
| 许可证 | MIT |
| 声明的 DSH 范围 | `>=0.2.2-rc.1` |
| 验证环境 | DSH 0.2.2-rc.5 · 2026-11-26 |
| 我 profile 里的状态 | 已启用 |

## 它做什么

Embeds a Herdr terminal in the DSH sidebar and auto-connects to your remote Herdr session over the host PTY service.

## 推荐配置

暂无。我的 profile 里没有它的配置行。

## 已知的坑

- 没有发 npm，索引里是 git 来源（固定到提交）。

## 备注

- DSH 版本范围写在 `dsh.engines.dsh` 里。

## 装完还要做

- 需要先有一个远程 Herdr 会话。
