// @ts-check
const { defineConfig } = require('@playwright/test');

// Chỉ dùng khi máy đang sau proxy (vd: máy ảo / mạng công ty).
// Trên laptop ở nhà của Tri không có biến HTTPS_PROXY nên proxy = undefined,
// Playwright sẽ đi thẳng ra internet như bình thường.
function getProxy() {
  const raw = process.env.HTTPS_PROXY || process.env.https_proxy;
  if (!raw) return undefined;
  try {
    const u = new URL(raw);
    const proxy = { server: `${u.protocol}//${u.host}` };
    if (u.username) proxy.username = decodeURIComponent(u.username);
    if (u.password) proxy.password = decodeURIComponent(u.password);
    return proxy;
  } catch {
    return { server: raw };
  }
}

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30 * 1000,
  expect: { timeout: 5000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'https://www.saucedemo.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    proxy: getProxy(),
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
  ],
});
