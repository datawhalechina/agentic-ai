import { useEffect, useMemo, useRef, useState } from 'react';
import { search, highlightSnippet } from '../lib/search.js';

export default function SearchModal({ open, index, onClose }) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const inputRef = useRef(null);

  const results = useMemo(
    () => (query.trim() ? search(index, query).slice(0, 12) : []),
    [query, index]
  );

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelected(0);
      const timer = setTimeout(() => inputRef.current?.focus(), 30);
      return () => clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    setSelected(0);
  }, [query]);

  if (!open) return null;

  const go = (item) => {
    window.location.hash = `/article/${item.slug}`;
    onClose();
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelected((s) => Math.min(s + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelected((s) => Math.max(s - 1, 0));
    } else if (e.key === 'Enter' && results[selected]) {
      e.preventDefault();
      go(results[selected]);
    }
  };

  return (
    <div className="search-overlay" onClick={onClose}>
      <div className="search-panel" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <div className="search-box">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="搜索章节、概念、关键词…"
            aria-label="搜索课程内容"
          />
          <button className="search-close" onClick={onClose} type="button" aria-label="关闭搜索">
            Esc
          </button>
        </div>

        <div className="search-results">
          {query.trim() && results.length === 0 && (
            <div className="search-empty">没有找到相关内容，换个关键词试试？</div>
          )}

          {!query.trim() && (
            <div className="search-hint">
              试试输入：
              {['反思', '工具', 'MCP', '评估', '多智能体', '规划'].map((k) => (
                <button key={k} className="search-tag" onClick={() => setQuery(k)} type="button">
                  {k}
                </button>
              ))}
            </div>
          )}

          {results.map((item, i) => (
            <button
              key={item.slug}
              className={`search-result ${i === selected ? 'sel' : ''}`}
              onMouseEnter={() => setSelected(i)}
              onClick={() => go(item)}
              type="button"
            >
              <div className="sr-title">
                <span className="sr-no">{item.no}</span>
                {item.zh}
                <span className="sr-module">· 第 {item.moduleNo} 章 {item.moduleZh}</span>
              </div>
              {item.snippet && (
                <div
                  className="sr-snippet"
                  dangerouslySetInnerHTML={{ __html: highlightSnippet(item.snippet, query) }}
                />
              )}
            </button>
          ))}
        </div>

        <div className="search-foot">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> 选择
          </span>
          <span>
            <kbd>Enter</kbd> 打开
          </span>
          <span>
            <kbd>Esc</kbd> 关闭
          </span>
        </div>
      </div>
    </div>
  );
}
