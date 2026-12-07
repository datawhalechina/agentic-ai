import { useEffect, useMemo, useState } from 'react';
import data from './data/content.json';
import { useRoute } from './lib/router.js';
import { buildIndex } from './lib/search.js';
import TopBar from './components/TopBar.jsx';
import Sidebar from './components/Sidebar.jsx';
import Home from './components/Home.jsx';
import About from './components/About.jsx';
import Article from './components/Article.jsx';
import SearchModal from './components/SearchModal.jsx';

const THEME_KEY = 'agenticai-theme';
const HOME_TITLE = 'Agentic AI 学习站 · 吴恩达 Agentic AI 中文教程';

export default function App() {
  const route = useRoute();
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(THEME_KEY) || 'dark';
    } catch {
      return 'dark';
    }
  });
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const index = useMemo(() => buildIndex(data), []);

  const flat = useMemo(
    () =>
      data.modules.flatMap((m) =>
        m.chapters.map((c) => ({ m, c }))
      ),
    []
  );

  const current = route.name === 'article' ? flat.find(({ c }) => c.slug === route.slug) : null;

  // 主题
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  // 路由切换：回到顶部、收起移动端菜单、更新标题
  useEffect(() => {
    window.scrollTo(0, 0);
    setMenuOpen(false);
    if (current) {
      document.title = `${current.c.zh} · ${current.m.zh} · Agentic AI 学习站`;
    } else if (route.name === 'about') {
      document.title = `关于本项目 · Agentic AI 学习站`;
    } else {
      document.title = HOME_TITLE;
    }
  }, [route.name, route.slug, current]);

  // 快捷键：Ctrl/⌘ + K 打开搜索，Esc 关闭
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  let prev = null;
  let next = null;
  if (current) {
    const idx = flat.indexOf(current);
    prev = idx > 0 ? flat[idx - 1] : null;
    next = idx < flat.length - 1 ? flat[idx + 1] : null;
  }

  return (
    <div className="app">
      <TopBar
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onOpenSearch={() => setSearchOpen(true)}
        onToggleMenu={() => setMenuOpen((v) => !v)}
      />

      <Sidebar modules={data.modules} route={route} open={menuOpen} onNavigate={() => setMenuOpen(false)} />

      {menuOpen && <div className="scrim" onClick={() => setMenuOpen(false)} />}

      <main className="main">
        {route.name === 'home' && <Home data={data} />}

        {route.name === 'about' && <About readme={data.readme} />}

        {route.name === 'article' &&
          (current ? (
            <Article m={current.m} c={current.c} prev={prev} next={next} />
          ) : (
            <NotFound />
          ))}

        <footer className="site-footer">
          <p>
            基于 Andrew Ng《Agentic AI》系列课程整理 · 翻译与整理 © Datawhale 社区
          </p>
          <p>
            许可协议{' '}
            <a href="http://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noreferrer">
              CC BY-NC-SA 4.0
            </a>{' '}
            · 源码仓库{' '}
            <a href="https://github.com/datawhalechina/agentic-ai" target="_blank" rel="noreferrer">
              datawhalechina/agentic-ai
            </a>
          </p>
        </footer>
      </main>

      <SearchModal open={searchOpen} index={index} onClose={() => setSearchOpen(false)} />
    </div>
  );
}

function NotFound() {
  return (
    <div className="notfound">
      <h1>404</h1>
      <p>没有找到该章节，它可能已编号调整或尚未完成。</p>
      <a className="btn primary" href="#/">
        返回首页
      </a>
    </div>
  );
}
