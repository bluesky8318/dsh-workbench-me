# 上下文压缩（`billion-context`）

上下文压缩插件：上下文窗口很小也够用，token 少用 5 倍，单个会话可以持续一个月。

| | |
|---|---|
| 清单 | 「我的推荐」 |
| 固定版本 | `0.1.219` · npm 包 `billion-context@0.1.219` |
| 仓库 | https://github.com/ranxianglei/billion-context |
| 许可证 | 未声明 |
| 声明的 DSH 范围 | 未声明 |
| 验证环境 | DSH 0.2.2-rc.5 · 2026-11-26 |
| 我 profile 里的状态 | 已启用 |

## 它做什么

A context-compression plugin — small context windows (a 100K context is enough), 5x fewer tokens, month-long single sessions, and compression quality.

会话很长时，把已经用过的内容折成摘要，需要时再展开；上下文占用情况有专门的状态查询。

## 推荐配置

暂无。我的 profile 里没有它的配置行。

## 已知的坑

- 包里只声明了 `engines.node >= 20`，没有声明 DSH 版本范围。

## 装完还要做

无。
