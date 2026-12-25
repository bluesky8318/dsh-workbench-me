# 可视化插件市场（`dshmarket`）

DSH 可视化插件市场：浏览、搜索社区插件，一键安装。

| | |
|---|---|
| 清单 | 「我的推荐」 |
| 固定版本 | `1.88.11` · npm 包 `dshmarket@1.88.11` |
| 仓库 | https://github.com/dsh-market/dsh-market |
| 主页 | https://dshmarket.com |
| 许可证 | 未声明 |
| 声明的 DSH 范围 | `>=0.1.0-rc.7` |
| 验证环境 | DSH 0.2.2-rc.5 · 2026-11-26 |
| 我 profile 里的状态 | 已启用 |

## 它做什么

Visual plugin market inside DeepSeek Harness — browse, search, and one-click install community plugins.

第三方插件市场，收录 12,000+ 社区插件（来自 awesome-dsh-plugin 目录）。支持搜索、安装前安全扫描、更新、分组、备注、备份与恢复。

## 推荐配置

暂无。我的 profile 里没有它的配置行。

## 已知的坑

- 它的「收藏」只写在本机 profile 的 `state.json`，不上传。重装或换机以后收藏就没了 —— 这就是这个仓库存在的原因。
- 给插件写配置时，选项必须放在 `config:` 下面；写在顶层会被悄悄忽略（dshmarket README 提到的 #227）。
- 目录地址可以用环境变量 `DSHM_REGISTRY_URL` 换掉。

## 装完还要做

无。
