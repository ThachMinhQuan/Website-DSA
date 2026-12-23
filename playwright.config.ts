import { defineConfig } from '@playwright/test';

// Dùng Microsoft Edge có sẵn trên máy (channel: 'msedge'), không cần tải trình duyệt riêng.
// Đổi thành channel: 'chrome' hoặc bỏ dòng channel sau khi chạy `npx playwright install chromium`.
export default defineConfig({
  testDir: 'tests',
  timeout: 60000,
  fullyParallel: false,
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:4173/',
    channel: process.env.PW_CHANNEL ?? 'msedge',
  },
  webServer: {
    command: 'npx vite build && npx vite preview --port 4173 --strictPort',
    url: 'http://localhost:4173/',
    reuseExistingServer: true,
    timeout: 120000,
  },
});
