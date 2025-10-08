// playwright.config.js
// -------------------------------------------
// Playwright 共通設定ファイル（CommonJS形式）
// -------------------------------------------

const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests', // テストファイルのディレクトリ
  timeout: 60 * 1000, // 各テストのタイムアウト
  fullyParallel: true, // 並列実行を有効化
  reporter: 'html', // HTMLレポート出力

  use: {
    headless: true, // Docker内はヘッドレス推奨
    viewport: { width: 1280, height: 900 },
    locale: 'ja-JP',
    timezoneId: 'Asia/Tokyo',
    colorScheme: 'light',
    deviceScaleFactor: 1,
  },

  // スナップショットやレポートの保存場所
  outputDir: 'test-results',
  snapshotDir: 'tests/compare.spec.js-snapshots',

  // CI環境（Dockerなど）向け設定
  workers: process.env.CI ? 1 : undefined,

  projects: [
    {
      name: 'B.LEAGUE',
      use: { baseURL: 'https://spaia.jp/basketball/bleague/' },
    },
    {
      name: 'B.LEAGUE_STAGING',
      use: { baseURL: 'http://staging.spaia.jp/basketball/bleague/' },
    },
    {
      name: 'B1.LEAGUE',
      use: { baseURL: 'https://spaia.jp/basketball/bleague/b1' },
    },
   ],
});

