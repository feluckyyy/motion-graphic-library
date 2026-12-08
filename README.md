# Motion Graphic Library（动态图形素材库）

根据 [Nick Saraev · AI Video Editing 1 Hour Course](https://www.youtube.com/watch?v=5C_l4yBFeq8) 片中描述重建的 HTML 动态图形库。

> 视频里展示的是他自己本地的「一堆会动的网页」；**并没有提供可下载的官方 zip**。本仓库是按逐字稿里的工作流与视觉决策（纸色、颗粒、浮起卡片、Chakra Petch、分类）做的可运行重建，方便你学习同一套方法。

## 语言 / Languages

- **English:** [`index.html`](index.html) — 英文模板 `templates/**/*.html`
- **中文（简体）：** [`index.zh.html`](index.zh.html) — Chinese templates are sibling files `templates/**/*.zh.html`（如 `templates/illustrative/earth-globe.zh.html`）
- 两个首页右上角都有 **English / 中文** 切换按钮。/ Both homepages have an **English / 中文** switch in the top-right corner.

## 怎么打开

1. 用浏览器直接打开 `index.html`（本地文件协议即可）。
2. 在首页按分类筛选，点击卡片可预览；也可点「新标签打开」进入 1920×1080 舞台页。
3. 若缩略图空白，多半是浏览器限制了 iframe 嵌套本地文件——用任意静态服务器打开更稳，例如：
   ```bash
   cd motion-graphic-library && python3 -m http.server 8765
   ```
   然后访问 `http://localhost:8765/`。

## 和视频的对应关系

| 片中概念 | 本库位置 |
|---|---|
| Motion graphics = 小网页再录屏（~7:40） | 全部 `templates/**` |
| Slider + prompt card（~19:47） | `templates/ui/prompt-slider.html` |
| Delegation tree（~19:49） | `templates/process/delegation-tree.html` |
| Hacker News funnel（~19:51） | `templates/explanatory/hacker-news-funnel.html` |
| Earth graphic（~19:25） | `templates/illustrative/earth-globe.html` |
| Compare wipe（~20:11） | `templates/ui/compare-wipe.html` |
| Paper + grain + lifted cards + Chakra Petch（~28:09） | `assets/shared.css` + 各模板 |
| “Stop hiring more people…”（~29:42） | `templates/emphasis/big-statement.html` |
| 分类：explanatory / illustrative / process / UI / emphasis | `templates/` 下五个文件夹 |

占位文案统一使用 `example.org` / `example-repo`，与片中要求一致。

## 怎么录进剪辑软件（Nick 的用法）

1. **全屏打开**某个模板页（舞台已是 16:9 / 1920×1080，页面会按窗口缩放）。
2. 用系统录屏或 OBS 录 3–8 秒循环动画。
3. 导出为 ProRes / 带透明通道的格式（若模板有透明需求可再改背景）。
4. 把 A-roll 交给模型生成**带时间戳的切点与逐字稿**，按剪辑准则滤掉口误与重录。
5. 听台词选对应 GFX（例如讲漏斗就叠 HN Funnel），铺在时间线上。

## 视觉系统速查

- 背景：纸色约 `#f4efe6`
- 纹理：CSS 噪点颗粒
- 卡片：浅色抬起阴影
- 字体：Google Fonts · Chakra Petch（标题略收一点）
- 强调色：暖橙 / 锈色 `#c45c26`
- 无外部 JS CDN（仅字体）

## 目录

```
motion-graphic-library/
├── index.html          # 素材库浏览器
├── README.md
├── assets/shared.css   # 共享视觉 token
└── templates/
    ├── emphasis/
    ├── process/
    ├── ui/
    ├── explanatory/
    └── illustrative/
```
