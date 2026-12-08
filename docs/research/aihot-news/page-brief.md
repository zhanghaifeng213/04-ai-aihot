# AIHOT `/en/daily` 克隆简报

## 路由映射

| 源站 | 本地 | 归属文件 |
|---|---|---|
| `https://aihot.news/en/daily` | `/en/daily` | `src/app/en/daily/page.tsx` |
| 同域其他路径（`/en`、`/en/all`、`/en/hot` 等） | 不克隆，保留绝对地址指向源站 | `src/components/sites/aihot-news/nav-links.ts`、`DailyMarkup.tsx` |

`/` 仍是模板首页，未被覆盖。`src/app/en/layout.tsx` 仅为 `/en/*` 引入源站样式。

## 取证方式

站点对自动化浏览器返回 `blocked / 567`，文档中明确要求脚本走公开 HTTP 且不要伪装浏览器。因此：

1. 用直接 HTTP 请求抓取 SSR HTML、编译 CSS 和图片代理资源；
2. 将资源改写成本地镜像 `docs/research/aihot-news/mirror/`，再用本地浏览器只渲染镜像做截图与 DOM 测量；
3. 没有向源站伪装 UA、也没有绕过其安全防护。

原始证据：`source.html`、`asset-map.json`、`inspection-mirror.json`、`mirror/`；截图：`docs/design-references/aihot-news/source-*.png`。

## 页面结构

- 桌面三栏：图标栏 64px + 导航侧栏 180px + 归档侧栏 280px，主内容区居中。
- 移动端：顶部条、日期 chips、单列文章、固定底栏；归档用原生 `<details>` 展开。
- 主内容： Daily / Weekly / Monthly 标签 → 日期导航 → 刊头（AI DAILY、日历、统计）→ Lead story → Today's highlights → 01 Industry news → 02 Tips & opinions → 03 Briefs → 上/下期导航 → 页脚。
- 配色：`--bg #faf9f6`、`--ink #202a30`、`--accent #176b75`；字体为 system-ui 栈，未加载 Web Font。

## 视口测量结果（源站 / 克隆）

| 视口 | 文档高度 | 主内容区 | 横向溢出 |
|---|---|---|---|
| 390×844 | 4867 / 4867 | x=0 w=390 | 无 |
| 768×1024 | 4425 / 4425 | x=84 w=664 | 无 |
| 1440×900 | 3149 / 3149 | x=208 w=1204 | 无 |
| 1920×1080 | 3201 / 3201 | x=208 w=1684 | 无 |

标题、按钮、链接、图片的逐元素几何与文本也全部一致；四个视口的整页截图像素差为 **0**。

## 资源

| 类型 | 本地路径 |
|---|---|
| 编译样式 | `src/styles/aihot-news.css` |
| 主图 | `public/sites/aihot-news/img-00.webp` |
| 站点图标 | `public/sites/aihot-news/mark.png` |
| 来源头像 | `public/sites/aihot-news/img-01.webp` ～ `img-06.jpg` |
| 生成组件 | `src/components/sites/aihot-news/DailyMarkup.tsx` |
| 交互增强 | `src/components/sites/aihot-news/InteractiveShell.tsx` |

图片来自源站带签名/过期时间的图片代理，本地副本是克隆时的静态快照。

## 验证

- `npm run check`：lint / typecheck / `next build` 全部通过，`/en/daily` 静态预渲染。
- 交互检查 10/10：图片加载、More 面板开合、In this issue 面板开合、Back to top 显隐与滚动、归档 `<details>` 切换、无运行时错误、320px 无横向溢出。
- 浏览器截图：`source-{viewport}.png` 与 `clone-{viewport}.png`；差异图：`diff-{viewport}.png`（全黑）。

## 已知差异与后续

- 只克隆了 `/en/daily` 一个路由；其他链接明确指向源站。
- 源站的客户端行为（主题持久化、平滑滚动、移动端抽屉的完整内容）通过镜像无法观察，克隆中按可见控件实现了等价交互，细节可能与源站 JS 版本不同。
- `src/styles/aihot-news.css` 是源站编译后的 Tailwind 产物；类名与 `DailyMarkup.tsx` 一一对应，可通过改类名/改样式表调整。
- 由于 Next.js 全局样式表的特性，从 `/en/daily` 客户端跳转到 `/` 时源站样式可能残留；直接访问 `/` 不受影响。

## 运行

```bash
npm run dev
# 打开 http://localhost:3000/en/daily
```
