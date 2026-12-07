import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

/* ============================================================
   首屏启动动画：内容渲染完成后淡出并移除启动层
   - 最小展示时长，避免极快加载时的闪烁
   - 只在整页加载时出现，路由切换不会重播
   ============================================================ */
const bootEl = document.getElementById('boot');
if (bootEl) {
  const MIN_SHOW_MS = 480;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      setTimeout(() => {
        bootEl.classList.add('boot--hide');
        setTimeout(() => bootEl.remove(), 520);
      }, MIN_SHOW_MS);
    });
  });
}
