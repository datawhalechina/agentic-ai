import { useEffect, useState } from 'react';

export default function Toc({ headings }) {
  const [active, setActive] = useState(headings[0]?.slug || '');

  useEffect(() => {
    const els = headings
      .map((h) => document.getElementById(h.slug))
      .filter(Boolean);
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) setActive(visible[0].target.id);
      },
      { rootMargin: '-80px 0px -70% 0px', threshold: 0 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings]);

  const jump = (e, slug) => {
    e.preventDefault();
    document.getElementById(slug)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <aside className="toc">
      <div className="toc-title">本文目录</div>
      <ul className="toc-list">
        {headings.map((h) => (
          <li key={h.slug} className={`depth-${h.depth}`}>
            <a
              href={`#${h.slug}`}
              className={active === h.slug ? 'active' : ''}
              onClick={(e) => jump(e, h.slug)}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
      <button className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        ↑ 返回顶部
      </button>
    </aside>
  );
}
