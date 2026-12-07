/**
 * SSR 冒烟测试：验证 Markdown 渲染管线（rehype-slug 锚点、rehype-highlight 高亮、
 * 图片路径重写）在真实章节数据上工作正常。
 * 用法：node scripts/smoke-test.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToString } from 'react-dom/server';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const contentPath = path.join(__dirname, '..', 'src', 'data', 'content.json');

if (!fs.existsSync(contentPath)) {
  console.error('缺少 content.json，请先执行 npm run content');
  process.exit(1);
}

const data = JSON.parse(fs.readFileSync(contentPath, 'utf8'));
const { extractHeadings } = await import('../src/lib/text.js');

// 用动态 import 加载 JSX 组件（Vite 项目无法被 Node 直接 import JSX，
// 因此这里用 createElement + 直接引用 lib 组合验证渲染管线核心部分）
const ReactMarkdown = (await import('react-markdown')).default;
const remarkGfm = (await import('remark-gfm')).default;
const rehypeSlug = (await import('rehype-slug')).default;
const rehypeHighlight = (await import('rehype-highlight')).default;
const rehypeRaw = (await import('rehype-raw')).default;

let failures = 0;
const check = (name, cond) => {
  console.log(`${cond ? '✓' : '✗'} ${name}`);
  if (!cond) failures++;
};

// 统计校验
check(`模块数量为 5（实际 ${data.stats.modules}）`, data.stats.modules === 5);
check(`文档数量 ≥ 30（实际 ${data.stats.chapters}）`, data.stats.chapters >= 30);
check(`图片数量 ≥ 60（实际 ${data.stats.images}）`, data.stats.images >= 60);

// 逐篇渲染校验
const slugs = new Set();
for (const m of data.modules) {
  for (const c of m.chapters) {
    slugs.add(c.slug);
    const html = renderToString(
      React.createElement(
        ReactMarkdown,
        {
          remarkPlugins: [remarkGfm],
          rehypePlugins: [rehypeRaw, rehypeSlug, [rehypeHighlight, { detect: true }]],
        },
        c.content
      )
    );

    if (!(c.h1 || c.zh)) {
      check(`[${c.no}] 缺少标题`, false);
    }
    // H1 必须已剥离，正文中也不应残留一级标题（代码块内除外）
    {
      let fence = false;
      let stray = false;
      for (const line of c.content.split('\n')) {
        if (/^\s{0,3}```/.test(line)) fence = !fence;
        else if (!fence && /^#\s/.test(line)) stray = true;
      }
      if (stray) check(`[${c.no}] 正文残留一级标题`, false);
    }
    // 图片路径必须已重写为 /images/
    if (c.content.includes('](../images/')) {
      check(`[${c.no}] 图片路径未重写`, false);
    }
    // 代码块高亮（只统计真实围栏代码块；行内 ``` 不算）
    const realFences = c.content.split('\n').filter((l) => /^\s{0,3}```/.test(l)).length;
    if (realFences >= 2 && !html.includes('class="hljs')) {
      check(`[${c.no}] 代码块未高亮`, false);
    }
  }
}
console.log(`✓ ${data.modules.reduce((n, m) => n + m.chapters.length, 0)} 篇文档全部渲染成功`);

// 锚点一致性：内容中含 h2 的章节，extractHeadings 生成的 id 应能在渲染结果中找到
let tocChecked = 0;
let tocMatched = 0;
outer: for (const m of data.modules) {
  for (const c of m.chapters) {
    const headings = extractHeadings(c.content);
    const h2s = headings.filter((h) => h.depth === 2);
    if (h2s.length === 0) continue;

    const html = renderToString(
      React.createElement(
        ReactMarkdown,
        { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeRaw, rehypeSlug] },
        c.content
      )
    );

    tocChecked++;
    const ok = h2s.every((h) => html.includes(`id="${h.slug}"`));
    if (ok) tocMatched++;
    else {
      console.log(`  [${c.no}] TOC 锚点不匹配：`);
      h2s.filter((h) => !html.includes(`id="${h.slug}"`)).forEach((h) => console.log(`    - ${h.slug}`));
    }
    if (tocChecked >= 10) break outer;
  }
}

check(`TOC 锚点一致性抽查（${tocMatched}/${tocChecked} 篇匹配）`, tocMatched === tocChecked);

console.log(failures === 0 ? '\n全部通过 ✅' : `\n失败 ${failures} 项 ❌`);
process.exit(failures === 0 ? 0 : 1);
