# ACP 调用本机 CLI agent（`dsh-plugin-zn-agent-client`）

在 DSH 里通过 ACP 调用本机 CLI agent（Claude Code、Codex、Gemini CLI、opencode 等）。

| | |
|---|---|
| 清单 | 「我的推荐」 |
| 固定版本 | `0.3.0` · GitHub 仓库，固定到提交 `4a50f03`（标签 `v0.3.0`） |
| 仓库 | https://github.com/bluesky8318/dsh-plugin-zn-agent-client |
| 许可证 | MIT |
| 声明的 DSH 范围 | `>=0.2.2-rc.3` |
| 验证环境 | DSH 0.2.2-rc.5 · 2026-11-26 |
| 我 profile 里的状态 | 已启用 |

## 它做什么

DSH plugin that adds ACP (Agent Client Protocol) capability: invoke local CLI agents (Claude Code, Codex, Gemini CLI, opencode, etc.) over stdio from within DeepSeek Harness.

我自己写的插件。

## 推荐配置

见同目录的 `config.patch.yml`。要点：

- `agents`：可调用的 CLI agent 列表。每项有 `id`、`displayName`、`command`；`args` 是 ACP 模式的启动参数，`cliArgs` 是 TUI 模式（CLI Agent 视图、外部终端）的参数。
- `defaultAgent: qoder`：没指定 agent 时用它（`call_acp_agent`、`/znacp`、子代理提供方）。
- `autoAllowPermissions: true`：自动同意 ACP 权限请求（默认是 `false`）。
- `logEvents: false`：诊断日志关闭。打开后会把进程生命周期和 stderr 摘要打到宿主控制台。
- `disabled: false`：显式写明启用。

## 已知的坑

- 没有发 npm，索引里是 git 来源（固定到提交）。
- `autoAllowPermissions: true` 和 `--dangerously-skip-permissions` 都是放宽权限的开关，只在信得过的仓库里用。

## 装完还要做

- 本机装好对应 CLI（`qodercli`、`kimi`、`mcode`、`pi`、`codex`、`claude`），并保证在 PATH 里。
