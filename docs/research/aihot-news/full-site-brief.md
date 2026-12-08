# AIHOT `/en` 全站克隆简报（开放 API 版）

## 背景与范围

源站不允许程序批量读取网页：对页面请求返回 `use_open_interfaces / 403`，明确要求改用开放 API、MCP 或 RSS。已验证 `/api/v1/*` 匿名只读可用，因此本项目改为**用开放 API 数据重建 `/en` 站点**，而不是逐页抓取 HTML。

先前已完成的 `/en/daily` 1:1 静态克隆保留不变；`/en/agent` 页面用此前成功取得的 HTML 做了 1:1 克隆。其他页面由 API 数据 + 同一份源站编译样式表生成。

## 数据快照

位置：`src/data/aihot/`。约 50 次 API 请求，远低于「同一 IP 每小时 150 次」限制。

| 数据 | 数量 |
|---|---:|
| 精选条目 `selected.json` | 1000 |
| 近 7 天公开动态 `all-items.json` | 180 |
| 日报索引 / 英文正文 | 30 / 8 |
| 周报索引 / 英文正文 | 12 / 5 |
| 月报索引 / 英文正文 | 7 / 4 |
| 热点话题 | 10 |
| 热点故事详情 | 10 |
| 重置监控 | 4 类 |
| 榜单 Markdown（总榜 / 价格 / 编程榜） | 3 |

`/en/all` 与 `/en/items/[id]` 对以上条目去重后提供 1180 条数据；列表页只显示最近 100 条以保持可用。

## 路由覆盖

| 路由 | 说明 |
|---|---|
| `/en`、`/en/all`、`/en/hot` | 首页、全部动态、热点 |
| `/en/agent` | 1:1 克隆（源站 HTML） |
| `/en/about`、`/en/changelog` | 依据公开文档重建 |
| `/en/daily` | 1:1 克隆（先前完成） |
| `/en/daily/archive`、`/en/daily/[date]` | 30 期索引 + 8 期英文正文 |
| `/en/weekly`、`/en/weekly/[week]` | 12 期索引 + 5 期正文 |
| `/en/monthly`、`/en/monthly/[month]` | 7 期索引 + 4 期正文 |
| `/en/topics`、`/en/topics/[slug]` | 6 个分类 + 7 个关键词话题 |
| `/en/leaderboard` 及 `prices`、`rules`、`category/[slug]`、`[model]` | 86 个模型页、4 个分类页 |
| `/en/codex-reset`、`/en/antigravity-reset`、`/en/claude-reset`、`/en/grok-bot-reset` | 4 类重置监控 |
| `/en/items/[id]`、`/en/story/[publicId]` | 快照内条目/故事按需服务端渲染 |

`next build` 产出 **174 个预渲染页面**，另有条目/故事动态路由。

## 未覆盖

- sitemap 中 2,326 个 story 与 2,995 个 item 详情没有逐页生成；只有快照内的条目可通过动态路由访问。
- 榜单非编程分类页复用总榜 Markdown，未单独抓取每个分类。
- `robots.txt` 禁止的 `/en/starred`、`/en/feedback` 及带 query 参数的页面未克隆。
- 除 `/en/daily` 和 `/en/agent` 外，页面布局是基于 API 内容与源站样式令牌的重建，不是逐像素 1:1。
- 报告页只含快照内正文；其余期次显示索引摘要并给出原始链接。

## 验证

- `npm run check`：lint / typecheck / `next build` 全部通过。
- 浏览器抽检 32/32：28 条桌面路由均 200、无运行时错误、无横向溢出；4 条移动端路由无横向溢出。
- `/en/daily` 四视口整页截图像素差仍为 0。

## 运行

```bash
npm run dev
# 或 npm run build && npm run start
# 打开 http://localhost:3000/en
```

## 使用限制

数据来自 AIHOT 公开 API。个人非商业、公益非商业和组织内部使用免费；对外商业产品、收费服务、公开镜像、代理接口或批量再分发须先取得 AIHOT 书面授权。详见源站 `terms`。
