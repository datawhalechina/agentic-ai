import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // 兜底：即使插件转换链路异常，也强制使用自动 JSX 运行时，避免 "React is not defined"
  esbuild: {
    jsx: 'automatic',
  },
  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 1500,
  },
});
