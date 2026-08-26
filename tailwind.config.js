/** @type {import('tailwindcss').Config} */
export default {
  // 仅扫描 src 下的源码,避免无关文件影响产物大小
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  // 避免 Tailwind 默认 preflight 与 Ant Design 自带的样式重置冲突
  corePlugins: {
    preflight: false,
  },
  theme: {
    extend: {
      colors: {
        // 冷灰画布 + 纯白卡片 + 蓝强调,接近常见云控制台观感
        primary: '#2563eb',
        paper: '#ffffff',
        canvas: '#f1f5f9',
        line: '#e2e8f0',
        ink: '#0f172a',
        muted: '#64748b',
        hover: '#f8fafc',
      },
      fontFamily: {
        sans: [
          'Inter',
          'SF Pro Display',
          'SF Pro Text',
          '-apple-system',
          'BlinkMacSystemFont',
          'PingFang SC',
          'Hiragino Sans GB',
          'Microsoft YaHei',
          'Segoe UI',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
      boxShadow: {
        paper: '0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px rgba(15, 23, 42, 0.04)',
        float: '0 12px 32px rgba(15, 23, 42, 0.10)',
      },
    },
  },
  plugins: [],
};
