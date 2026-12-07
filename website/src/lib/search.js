/** 构建全站搜索索引 */
export function buildIndex(data) {
  return data.modules.flatMap((m) =>
    m.chapters.map((c) => ({
      slug: c.slug,
      no: c.no,
      zh: c.zh,
      en: c.en,
      moduleNo: m.no,
      moduleZh: m.zh,
      color: m.color,
      text: c.plain || '',
    }))
  );
}

function makeSnippet(text, idx, len) {
  const start = Math.max(0, idx - 60);
  const end = Math.min(text.length, idx + len + 90);
  const prefix = start > 0 ? '…' : '';
  const suffix = end < text.length ? '…' : '';
  return prefix + text.slice(start, end) + suffix;
}

/** 搜索：中文按子串匹配，标题命中权重更高 */
export function search(index, query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const results = [];
  for (const item of index) {
    let score = 0;
    let snippet = '';

    const zhTitle = item.zh.toLowerCase();
    const enTitle = (item.en || '').toLowerCase();
    const body = item.text.toLowerCase();

    if (zhTitle.includes(q)) score += 10;
    if (enTitle.includes(q)) score += 6;

    const idx = body.indexOf(q);
    if (idx >= 0) {
      score += 3;
      snippet = makeSnippet(item.text, idx, q.length);
    }

    if (score > 0) results.push({ ...item, score, snippet });
  }

  return results.sort((a, b) => b.score - a.score);
}

/** 片段高亮：先转义 HTML，再包裹匹配片段 */
export function highlightSnippet(html, query) {
  const escaped = String(html)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  const q = query.trim();
  if (!q) return escaped;

  const safeQ = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return escaped.replace(new RegExp(safeQ, 'gi'), (m) => `<mark>${m}</mark>`);
}
