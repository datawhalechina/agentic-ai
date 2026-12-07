import { useEffect, useMemo, useState } from 'react';
import Markdown from './Markdown.jsx';
import Toc from './Toc.jsx';
import { extractHeadings } from '../lib/text.js';

export default function Article({ m, c, prev, next }) {
  const headings = useMemo(() => extractHeadings(c.content), [c]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [c]);

  return (
    <>
      <div className="progress-bar" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />

      <div className="article-page">
        <article className="article">
          <nav className="breadcrumb">
            <a href="#/">首页</a>
            <span>/</span>
            <a href="#/">第 {m.no} 章</a>
            <span>/</span>
            <span className="breadcrumb-current">
              {c.no} · {c.zh}
            </span>
          </nav>

          <h1 className="page-title">{c.h1 || c.zh}</h1>

          <div className="article-head">
            <span className="chip" style={{ '--accent': m.color }}>
              Module {m.no} · {m.zh}
            </span>
            <span className="read-time">约 {c.minutes} 分钟读完</span>
          </div>

          <Markdown>{c.content}</Markdown>

          <nav className="pager">
            {prev ? (
              <a className="pager-card prev" href={`#/article/${prev.c.slug}`}>
                <span className="pager-label">← 上一篇</span>
                <span className="pager-title">
                  {prev.c.no} {prev.c.zh}
                </span>
                <span className="pager-module">{prev.m.zh}</span>
              </a>
            ) : (
              <span className="pager-placeholder" />
            )}

            {next ? (
              <a className="pager-card next" href={`#/article/${next.c.slug}`}>
                <span className="pager-label">下一篇 →</span>
                <span className="pager-title">
                  {next.c.no} {next.c.zh}
                </span>
                <span className="pager-module">{next.m.zh}</span>
              </a>
            ) : (
              <span className="pager-placeholder" />
            )}
          </nav>
        </article>

        {headings.length > 1 && <Toc headings={headings} />}
      </div>
    </>
  );
}
