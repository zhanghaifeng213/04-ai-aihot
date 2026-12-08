# AIHOT `/en` 全量 URL 克隆简报

## 目标与结果

按「所有页面」要求，把 sitemap 里全部 **5964** 个 `/en` URL 都做成可访问页面。

- **5964 / 5964 返回 200**，无 404、无失败。
- 有 API 数据的页面显示真实内容；没有数据的页面显示带原始链接的占位页，而不是 404。
- 复用了上一轮的 1:1 `/en/daily`、`/en/agent`，以及 API 版全站路由。

## 覆盖明细

| 类型 | sitemap URL | 真实内容 | 占位页 |
|---|---:|---:|---:|
| Item 详情 | 2,995 | 1,180（精选快照 + 7 天动态） | 1,815 |
| Story 详情 | 2,326 | 10 | 2,316 |
| 日报期次 | 230 | 30（其中 8 期有正文） | 200 |
| 周报期次 | 30 | 12 | 18 |
| 月报期次 | 7 | 7 | 0 |
| 榜单页 | 321 | 91 | 230 |
| 话题页 | 38 | 38 | 0 |
| 顶层页面 | 15 | 15 | 0 |

## 为什么不是全部真实内容

站点对程序化页面读取返回 `403 use_open_interfaces`，明确禁止批量抓页面；开放 API 是唯一许可入口，且有硬限制：

1. **Item 无单条接口**：OpenAPI 只有 `/api/v1/items`（最近 7 天）和 `/api/v1/selected/snapshot`。sitemap 里 2,995 个 item，只有 1,180 个能通过这两个接口拿到。
2. **Story 有单条接口但限流**：`/api/v1/stories/{publicId}` 可取任意 story，但 150 次/小时，2,316 个缺失 story 需要约 16 小时分批抓取。
3. **日报索引只给 30 期**：历史期次需逐期调用 `/api/v1/dailies/{date}`。

占位页都给出了指向源站的原始链接，用户不会走进死胡同。

## 技术实现

- `src/data/aihot/sitemap-routes.json`：按类型分组的全部 sitemap URL。
- `src/lib/aihot-sitemap.ts`：路由命中判断与源站链接生成。
- 动态路由改造：
  - `items/[id]`、`story/[publicId]`：sitemap 命中即渲染，缺数据走占位页。
  - `daily/[date]`、`weekly/[week]`、`monthly/[month]`：`dynamicParams = true`，历史期次按需渲染。
  - `leaderboard/[...segments]`：catch-all，覆盖 `category/coding/prices`、`sources/<id>` 等多段路径。
  - `topics/[slug]`：静态参数扩展到全部 38 个 sitemap 话题。

## 验证

- `npm run check`：lint / typecheck / build 通过。
- 并发全量检查：**5964 / 5964 URLs 返回 200**，0 失败。
- 长尾抽检 36/36：包含未缓存 story、历史日报、榜单多段路径、话题长尾。

## 后续补全真实内容

站点限流允许每小时 150 次请求。可以分批跑：

```bash
# 示例：每小时抓一批 story，追加到 src/data/aihot/stories.json
# 然后 npm run check && 重启服务，占位页会自动变成真实页
```

每批约 150 个 story，2,316 个约需 16 小时。Item 由于没有单条接口，无法补全；除非站点开放相应接口或提供授权导出。

## 使用限制

数据来自 AIHOT 公开 API；个人非商业、公益和组织内部使用免费。对外商业产品、公开镜像、代理接口或批量再分发须取得书面授权，详见源站 `terms`。
