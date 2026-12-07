import { useEffect, useState } from 'react';

/**
 * 极简 Hash 路由，无需服务器 rewrite 配置，静态托管即可直接使用。
 * 路由格式：
 *   #/                首页
 *   #/about           关于本项目（README）
 *   #/article/2.1     文章
 */
export function parseHash() {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '/') return { name: 'home' };
  const parts = raw.split('/').filter(Boolean);
  if (parts[0] === 'article' && parts[1]) {
    return { name: 'article', slug: decodeURIComponent(parts[1]) };
  }
  if (parts[0] === 'about') return { name: 'about' };
  return { name: 'home' };
}

export function navigate(path) {
  window.location.hash = path;
}

export function useRoute() {
  const [route, setRoute] = useState(parseHash);
  useEffect(() => {
    const onChange = () => setRoute(parseHash());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}
