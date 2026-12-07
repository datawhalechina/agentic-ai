export default function TopBar({ theme, onToggleTheme, onOpenSearch, onToggleMenu }) {
  return (
    <header className="topbar">
      <button className="icon-btn menu-btn" onClick={onToggleMenu} aria-label="打开目录菜单">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <a className="brand" href="#/">
        <Logo />
        <span className="brand-text">
          Agentic <em>AI</em> 学习站
        </span>
      </a>

      <div className="topbar-right">
        <button className="search-trigger" onClick={onOpenSearch} aria-label="搜索课程内容">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <span className="search-trigger-text">搜索课程内容…</span>
          <kbd>Ctrl K</kbd>
        </button>

        <a
          className="icon-btn"
          href="https://github.com/datawhalechina/agentic-ai"
          target="_blank"
          rel="noreferrer"
          title="GitHub 源码仓库"
          aria-label="GitHub 源码仓库"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-1.94c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.24 3.34.95.1-.74.4-1.24.73-1.52-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.66.41.36.78 1.06.78 2.14v3.18c0 .31.21.67.8.55A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
          </svg>
        </a>

        <button className="icon-btn" onClick={onToggleTheme} title="切换明暗主题" aria-label="切换明暗主题">
          {theme === 'dark' ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="4.5" />
              <path d="M12 2v2.5M12 19.5V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.5M19.5 12H22M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}

export function Logo() {
  return (
    <span className="brand-logo">
      <svg width="26" height="26" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#22d3ee" />
            <stop offset="1" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="14" fill="#0b1120" />
        <path
          d="M32 9 L37.5 24.5 L54 26 L41.5 36.5 L45.5 53 L32 43.5 L18.5 53 L22.5 36.5 L10 26 L26.5 24.5 Z"
          fill="url(#logo-g)"
        />
      </svg>
    </span>
  );
}
