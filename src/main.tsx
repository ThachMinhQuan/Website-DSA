import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Mỗi tệp gồm đủ các bộ ký tự (latin, latin-ext, vietnamese) với unicode-range: trình duyệt chỉ tải phần cần.
import '@fontsource/be-vietnam-pro/400.css';
import '@fontsource/be-vietnam-pro/500.css';
import '@fontsource/be-vietnam-pro/600.css';
import '@fontsource/be-vietnam-pro/700.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/700.css';
import './index.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
