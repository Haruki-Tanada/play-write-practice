// tests/compare.spec.js
import { test, expect } from '@playwright/test';

test.describe.configure({ timeout: 60_000 });

test('full page visual test (header removed)', async ({ page }) => {
  // 現在実行中プロジェクトの baseURL を取得
  const baseURL = test.info().project.use.baseURL;
  console.log(`Testing URL: ${baseURL}`);

  await page.goto(baseURL, { waitUntil: 'load' });

  // --- ヘッダー非表示 ---
  await page.evaluate(() => {
    document.querySelectorAll('header, .site-header, .global-header, #header')
      .forEach(el => el.style.display = 'none');
  });

  // --- スクリーンショット比較 ---
  await expect(page).toHaveScreenshot('fullpage_no_header.png', {
    fullPage: true,
    maxDiffPixelRatio: 0.001,
  });
});

