# 黄北辰个人学术网站

Astro 静态站，构建产物是纯 HTML，可部署到 Cloudflare Pages / GitHub Pages / 任何静态托管。

## 本地预览

```bash
npm install
npm run dev      # 打开 http://localhost:4321
npm run build    # 产物在 dist/
```

## 改内容只动这几个文件

| 想改什么 | 改哪里 |
|---|---|
| 姓名、职称、邮箱、域名、Google Scholar 等外链 | `src/data/site.ts` |
| 论文清单（标题、作者、摘要、DOI、关键词） | `src/data/papers.ts` |
| 研究方向的分组和说明文字 | `src/data/papers.ts` 里的 `TOPICS` |
| 首页自我介绍 | `src/pages/index.astro` |
| 中文页 | `src/pages/zh/index.astro` |
| 简历页 | `src/pages/cv.astro` |
| 教学页 | `src/pages/teaching.astro` |
| 配色、字号、间距 | `src/styles/global.css` 顶部的 CSS 变量 |

## 加一篇论文

打开 `src/data/papers.ts`，在 `papers` 数组里复制最近的一条，改字段即可。构建时会自动生成 `/research/<slug>/` 页面，并自动进 sitemap。

必填：`slug`、`title`、`authors`、`status`、`year`、`abstract`、`topics`、`bibtex`。

几个注意点：

- `title` 必须和期刊页或 SSRN 页完全一致，包括副标题里的冒号——这是搜索引擎命中标题查询的前提。
- `slug` 一旦上线就不要再改，改了等于把旧链接作废。用长一点的英文短语，别用日期。
- `status` 三选一：`published` / `rr` / `working`。
- `featured: true` 会让它出现在首页的 Selected papers 里，首页保持三条左右。
- 作者名统一写 `Michael Beichen Huang`，中文论文写 `黄北辰`，这两种会自动加粗。

## 部署到 Cloudflare Pages

1. 把 `site/` 推到一个 GitHub 仓库。
2. Cloudflare 控制台 → Workers & Pages → Create → Pages → Connect to Git，选仓库。
3. 构建配置：Framework preset 选 `Astro`，Build command `npm run build`，Output directory `dist`。
4. 环境变量加一条 `NODE_VERSION = 22`，否则可能用旧版 Node 构建失败。
5. 绑定自定义域名后，改两个地方的网址：`astro.config.mjs` 的 `site`，和 `src/data/site.ts` 的 `url`。`public/robots.txt` 里的 sitemap 地址也要顺手改。

## 换域名后要同步的三处

- `astro.config.mjs` → `site`
- `src/data/site.ts` → `url`
- `public/robots.txt` → `Sitemap:`
