# Agentic AI 学习站（website）

基于 **Vite + React + react-markdown** 的课程文档展示系统，为仓库根目录的 Markdown 教程
提供现代化的在线阅读体验。内容在构建时自动从仓库根目录扫描生成，**更新文档后无需改动前端代码**。

## 功能特性

- 首页门户：Hero 区、学习统计、模块卡片目录、项目亮点
- 侧边栏目录树：模块折叠 / 展开、当前章节高亮、移动端抽屉式菜单
- 文章阅读页：统一页面大标题（源自文档 H1，缺失时以文件名兜底）、面包屑、阅读时长、
  右侧自动目录（TOC）滚动联动高亮、阅读进度条、上一篇 / 下一篇
- 全文搜索：`Ctrl + K` / `⌘ + K` 唤起、方向键选择、命中片段高亮（`lib/search.js`）
- 明暗双主题：`localStorage` 记忆偏好
- 代码块语法高亮（未标注语言的代码块自动识别）+ 一键复制
- 首屏启动动画：纯 CSS 内联渲染的品牌启动过渡，主题预加载避免首屏闪色
- 目录锚点 id 与 `rehype-slug` 完全一致（`lib/text.js` 使用 `github-slugger`）
- 纯静态产物：Hash 路由，可直接部署到 GitHub Pages / Netlify / 任意静态托管

## 目录结构

```
website/
├─ scripts/
│  ├─ generate-content.mjs   # 内容构建：扫描根目录 Markdown → src/data/content.json，并复制图片
│  └─ smoke-test.mjs         # SSR 冒烟测试：渲染校验 / 锚点一致性 / 图片路径 / 代码高亮
├─ src/
│  ├─ main.jsx               # 入口
│  ├─ App.jsx                # 路由（Hash）、主题、布局、快捷键
│  ├─ styles.css             # 设计系统：CSS 变量 + 明暗主题 + Markdown 排版 + 代码高亮
│  ├─ components/
│  │  ├─ TopBar.jsx          # 顶栏：品牌 / 搜索入口 / 主题切换 / GitHub
│  │  ├─ Sidebar.jsx         # 侧边栏目录树
│  │  ├─ Home.jsx            # 首页
│  │  ├─ About.jsx           # 关于本项目（渲染 README）
│  │  ├─ Article.jsx         # 文章页
│  │  ├─ Toc.jsx             # 右侧目录（滚动联动）
│  │  ├─ Markdown.jsx        # Markdown 渲染（GFM / HTML / 锚点 / 高亮 / 复制）
│  │  └─ SearchModal.jsx     # 搜索弹窗
│  └─ lib/
│     ├─ router.js           # 极简 Hash 路由
│     ├─ text.js             # 标题提取与锚点 id（与 rehype-slug 对齐）
│     └─ search.js           # 搜索索引、检索、片段高亮
├─ public/                   # favicon.svg；（构建时自动生成 images/）
└─ index.html
```

## 常用脚本

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 生成内容 + 启动开发服务器（http://localhost:5173） |
| `npm run build` | 生成内容 + 构建静态产物（`dist/`） |
| `npm run preview` | 本地预览构建产物（http://localhost:4173） |
| `npm run content` | 仅重新生成 `src/data/content.json` 并同步图片 |
| `node scripts/smoke-test.mjs` | 渲染管线冒烟测试（需先 `npm run content`） |

## 内容约定（自动扫描，无需手动维护）

- 根目录下 `数字. 模块中文名[English Name]/` 形式的文件夹 → 一级模块（按数字排序）
- 模块内 `数字.数字 章节中文名[English Name].md` → 章节（按编号排序）
- 章节内的图片引用（`../images/x.png`）自动重写为站点路径 `/images/x.png`
- 文档首个 `#` 标题作为页面大标题；正文中多余的一级标题自动降级为 `##`

## 部署

构建产物为纯静态文件（Hash 路由，无需服务器 rewrite）：

```bash
npm run build
# 将 dist/ 目录部署到任意静态托管即可
```

部署到 GitHub Pages 等子路径场景时，可在 `vite.config.js` 中设置 `base: '/<repo-name>/'`。
