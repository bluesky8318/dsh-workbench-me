# 移动端插件（`dsh-mobile-plugin`）

把手机、平板接上这台电脑的 DSH：对话、文件转发、插件管理都在手上。

| | |
|---|---|
| 清单 | 「我的推荐」 |
| 固定版本 | `0.5.238` · npm 包 `dsh-mobile-plugin@0.5.238` |
| 仓库 | https://github.com/WNLUO/dsh-mobile-plugin |
| 许可证 | MIT |
| 声明的 DSH 范围 | `>=0.2.0-0 || ^0.3.0-0 || ^0.4.0-alpha.1 || ^0.4.0-0 || ^0.4.1-0` |
| 验证环境 | DSH 0.2.2-rc.5 · 2026-12-04（本机装上并启用） |
| 我 profile 里的状态 | 已启用 |

## 它做什么

Connect your phone or tablet to this computer's DSH: conversations, file transfer and plugin management on mobile.

AI-HUB 手机 App 的桌面端插件。装上以后，手机经中转或局域网连回这台电脑：看会话、接着聊、点审批和提问、排队插话、看 Git 状态和 diff、传文件、管插件、换模型、管定时任务和子代理。只开手机需要的接口（`/api/mobile/v1/*`），不暴露 shell、系统设置和任意文件写入。

## 推荐配置

暂无。我的 profile 里没有它的配置行。

## 已知的坑

- 插件默认自己会自动更新（插件面板里可以关）。索引固定的是 `0.5.159`，本机装的可能已经自己升到更高版本。

## 装完还要做

- 在 DSH 里打开「设置 → 移动端 → 打开配置页面」，用手机 App 扫码配对；配对时选权限档位（完整 / 审批 / 只读）。
