# Skills 管理器（`@michengai/dsh-skills-manager`）

DSH Skills Manager：在 DSH 里统一加载、安全管理本机 Agent Skills。

| | |
|---|---|
| 清单 | 「我的收藏」 |
| 固定版本 | `1.5.26` · npm 包 `@michengai/dsh-skills-manager@1.5.26` |
| 仓库 | https://github.com/MichengAI/dsh-skills-manager |
| 许可证 | Apache-2.0 |
| 声明的 DSH 范围 | `>=0.2.2-rc.1 <0.5.0-0` |
| 验证环境 | DSH 0.2.2-rc.5 · 2026-11-26 |
| 我 profile 里的状态 | 已安装、已禁用 |

## 它做什么

DSH Skills Manager — load and safely manage local Agent Skills in DeepSeek Harness.

## 推荐配置

见同目录的 `config.patch.yml`。要点：

- `id: skills-manager`：DSH 配置树里这个插件的条目 id。
- `disabled: true`：已安装、不加载。

## 已知的坑

- 声明的 DSH 范围是 `>=0.2.2-rc.1 <0.3.0-0`。

## 装完还要做

无。
