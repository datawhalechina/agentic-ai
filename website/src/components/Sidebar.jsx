import { useEffect, useState } from 'react';

export default function Sidebar({ modules, route, open, onNavigate }) {
  const activeSlug = route.name === 'article' ? route.slug : null;

  const [expanded, setExpanded] = useState(() => {
    const init = {};
    modules.forEach((m) => {
      init[m.no] = true;
    });
    return init;
  });

  // 当前文章所属模块自动展开
  useEffect(() => {
    if (!activeSlug) return;
    const owner = modules.find((m) => m.chapters.some((c) => c.slug === activeSlug));
    if (owner) setExpanded((prev) => ({ ...prev, [owner.no]: true }));
  }, [activeSlug, modules]);

  const toggle = (no) => setExpanded((prev) => ({ ...prev, [no]: !prev[no] }));

  return (
    <aside className={`sidebar ${open ? 'open' : ''}`}>
      <div className="sidebar-inner">
        <div className="sidebar-quick">
          <a
            className={`side-link ${route.name === 'home' ? 'active' : ''}`}
            href="#/"
            onClick={onNavigate}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1Z" />
            </svg>
            首页
          </a>
          <a
            className={`side-link ${route.name === 'about' ? 'active' : ''}`}
            href="#/about"
            onClick={onNavigate}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 16v-5M12 8h.01" />
            </svg>
            关于本项目
          </a>
        </div>

        <div className="sidebar-title">课程目录</div>

        <nav>
          {modules.map((m) => {
            const moduleActive = activeSlug && m.chapters.some((c) => c.slug === activeSlug);
            return (
              <div className="side-module" key={m.no}>
                <button
                  className={`side-module-head ${moduleActive ? 'current' : ''}`}
                  onClick={() => toggle(m.no)}
                  aria-expanded={!!expanded[m.no]}
                >
                  <span className="side-module-no" style={{ '--accent': m.color }}>
                    {m.no}
                  </span>
                  <span className="side-module-name">{m.zh}</span>
                  <svg
                    className={`chev ${expanded[m.no] ? 'open' : ''}`}
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m9 6 6 6-6 6" />
                  </svg>
                </button>

                {expanded[m.no] && (
                  <ul className="side-chapters">
                    {m.chapters.map((c) => (
                      <li key={c.slug}>
                        <a
                          href={`#/article/${c.slug}`}
                          className={`side-chapter ${c.slug === activeSlug ? 'active' : ''}`}
                          onClick={onNavigate}
                        >
                          <span className="side-chapter-no">{c.no}</span>
                          <span className="side-chapter-name">{c.zh}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
