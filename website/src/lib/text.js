import GithubSlugger from 'github-slugger';

/** 去掉行内 Markdown 标记（用于目录标题） */
export function stripInline(md) {
  return md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_~`]/g, '')
    .trim();
}

/**
 * 从 Markdown 原文中提取 h2 / h3 标题，生成与 rehype-slug 一致的锚点 id，
 * 供右侧目录（TOC）使用。
 */
export function extractHeadings(md) {
  const slugger = new GithubSlugger();
  const out = [];
  let inFence = false;

  for (const line of md.split('\n')) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const m = line.match(/^(##|###)\s+(.+?)\s*#*\s*$/);
    if (!m) continue;

    const text = stripInline(m[2]);
    if (!text) continue;
    out.push({ depth: m[1].length, text, slug: slugger.slug(text) });
  }
  return out;
}
