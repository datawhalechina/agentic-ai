/**
 * 读取仓库根目录下的章节 Markdown 与 README，
 * 生成前端使用的结构化内容数据，并同步复制图片到 public/images。
 *
 * 目录结构约定：
 *   1. Agentic工作流简介[Introduction to Agentic Workflows]/
 *       1.1 欢迎[Welcome].md
 *       ...
 *   images/*.png
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const siteRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(siteRoot, '..');
const dataDir = path.join(siteRoot, 'src', 'data');
const publicDir = path.join(siteRoot, 'public');

fs.mkdirSync(dataDir, { recursive: true });
fs.mkdirSync(publicDir, { recursive: true });

/* ------------------------------ 工具函数 ------------------------------ */

function splitBilingual(s) {
  const m = s.match(/^(.*?)\s*\[(.*)\]\s*$/);
  if (m) return { zh: m[1].trim(), en: m[2].trim() };
  return { zh: s.trim(), en: '' };
}

function extractH1(md) {
  const m = md.match(/^#\s+(.+?)\s*$/m);
  return m ? m[1].trim() : '';
}

// 标题规范化：
// - 首个一级标题由文章页统一渲染为页面大标题，从正文中剥离
// - 正文中其余一级标题降级为二级标题，保持文档层级一致
// - 跳过代码块内部（如 Python 注释以 # 开头，不能误伤）
function normalizeHeadings(md) {
  const lines = md.split(/\r?\n/);
  const out = [];
  let inFence = false;
  let seenFirstH1 = false;

  for (const line of lines) {
    if (/^\s{0,3}```/.test(line)) {
      inFence = !inFence;
      out.push(line);
      continue;
    }
    if (!inFence && /^#\s+/.test(line)) {
      if (!seenFirstH1) {
        seenFirstH1 = true;
        continue;
      }
      out.push('## ' + line.replace(/^#\s+/, ''));
      continue;
    }
    out.push(line);
  }
  return out.join('\n');
}

// 把 `../images/x.png` 重写为站点内 `/images/x.png`
function transformImages(md) {
  return md
    .replace(/\]\((?:\.\.\/|\.\/)?images\//g, '](/images/')
    .replace(/(src=["'])(?:\.\.\/|\.\/)?images\//g, '$1/images/');
}

// 粗略剥离 Markdown 语法，得到用于搜索与阅读时长的纯文本
function stripMarkdown(md) {
  return md
    .replace(/```[^\n]*\n([\s\S]*?)```/g, ' $1 ') // 代码块保留内容、去掉围栏
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')          // 图片
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')        // 链接保留文字
    .replace(/<[^>]+>/g, ' ')                       // HTML 标签
    .replace(/^#{1,6}\s+/gm, ' ')                   // 标题标记
    .replace(/[>*_~`|#]/g, ' ')                     // 其余符号
    .replace(/[ \t]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function readingMinutes(plain) {
  return Math.max(1, Math.round(plain.length / 350));
}

/* ------------------------------ 主流程 ------------------------------ */

const MODULE_COLORS = ['#06b6d4', '#8b5cf6', '#10b981', '#f59e0b', '#f43f5e'];
const DIR_RE = /^(\d+)\.\s*(.+)$/;
const FILE_RE = /^(\d+)\.(\d+)\s+(.+)\.md$/i;

// 复制图片资源
const imagesSrc = path.join(repoRoot, 'images');
const imagesDst = path.join(publicDir, 'images');
let imageCount = 0;
if (fs.existsSync(imagesSrc)) {
  fs.cpSync(imagesSrc, imagesDst, { recursive: true });
  imageCount = fs
    .readdirSync(imagesSrc)
    .filter((f) => /\.(png|jpe?g|gif|svg|webp)$/i.test(f)).length;
}

const modules = [];

for (const entry of fs.readdirSync(repoRoot, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const dirMatch = entry.name.match(DIR_RE);
  if (!dirMatch) continue;

  const moduleNo = parseInt(dirMatch[1], 10);
  const dirSplit = splitBilingual(dirMatch[2]);
  const dirPath = path.join(repoRoot, entry.name);

  const chapters = [];
  for (const file of fs.readdirSync(dirPath)) {
    const fileMatch = file.match(FILE_RE);
    if (!fileMatch) continue;

    const major = parseInt(fileMatch[1], 10);
    const minor = parseInt(fileMatch[2], 10);
    const no = `${major}.${minor}`;
    const fileSplit = splitBilingual(fileMatch[3]);

    const raw = fs.readFileSync(path.join(dirPath, file), 'utf8');
    const content = transformImages(raw);
    const plain = stripMarkdown(raw);

    chapters.push({
      no,
      major,
      minor,
      slug: no,
      zh: fileSplit.zh,
      en: fileSplit.en,
      h1: extractH1(raw),
      minutes: readingMinutes(plain),
      content: normalizeHeadings(content),
      plain: plain.slice(0, 8000),
    });
  }

  if (chapters.length === 0) continue;
  chapters.sort((a, b) => a.major - b.major || a.minor - b.minor);

  modules.push({
    no: moduleNo,
    zh: dirSplit.zh,
    en: dirSplit.en,
    color: MODULE_COLORS[(moduleNo - 1) % MODULE_COLORS.length],
    chapters: chapters.map(({ major, minor, ...rest }) => rest),
  });
}

modules.sort((a, b) => a.no - b.no);

const readmeRaw = fs.existsSync(path.join(repoRoot, 'README.md'))
  ? fs.readFileSync(path.join(repoRoot, 'README.md'), 'utf8')
  : '';

const totalChapters = modules.reduce((n, m) => n + m.chapters.length, 0);

const out = {
  generatedAt: new Date().toISOString(),
  stats: { modules: modules.length, chapters: totalChapters, images: imageCount },
  readme: transformImages(readmeRaw),
  modules,
};

fs.writeFileSync(path.join(dataDir, 'content.json'), JSON.stringify(out));
console.log(
  `[content] 生成完成：${modules.length} 个模块 / ${totalChapters} 篇文档 / ${imageCount} 张图片`
);
