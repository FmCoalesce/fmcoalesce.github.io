const { defineConfig } = require('playwright/test');
const local = process.env.PREVIEW_URL;
module.exports = defineConfig({
  testDir: './tests',
  workers: 1,
  use: {
    baseURL: local || 'http://127.0.0.1:4321',
    channel: process.env.BROWSER_CHANNEL || undefined,
    launchOptions: {args: ['--enable-unsafe-swiftshader','--in-process-gpu']},
  },
  webServer: local ? undefined : {
    command: 'npm run preview -- --host 127.0.0.1 --port 4321',
    url: 'http://127.0.0.1:4321',
  }
});
