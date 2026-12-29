const { test, expect } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
async function capture(page, name) {
  if (!process.env.DEMO_DIR) return;
  fs.mkdirSync(process.env.DEMO_DIR, { recursive: true });
  await page.screenshot({ path: path.join(process.env.DEMO_DIR, name + '.png') });
}
test('örnek görseli üç parçalı önizlemeye açar', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#btnSampleImage')).toBeVisible();
  await capture(page, '01-baslangic');
  await page.locator('#btnSampleImage').click();
  await expect(page.locator('#editorSection')).toBeVisible();
  for (let i = 0; i < 3; i++) {
    await expect.poll(() => page.locator('#previewTile' + i).evaluate(c => c.width)).toBeGreaterThan(0);
  }
  await capture(page, '02-editor');
  await page.locator('#btnOpenPreviewSide').click();
  await expect(page.locator('#previewModal')).toBeVisible();
  await capture(page, '03-onizleme');
});

test('renk ayarları sıfırlanır', async ({ page }) => {
  await page.goto('/');
  await page.locator('#btnSampleImage').click();
  await expect(page.locator('#editorSection')).toBeVisible();
  const brightness = page.locator('#brightnessSlider');
  await brightness.focus();
  await brightness.press('ArrowRight');
  await expect(brightness).not.toHaveValue('100');
  await page.locator('#btnResetFilters').click();
  await expect(brightness).toHaveValue('100');
  await expect(page.locator('#contrastSlider')).toHaveValue('100');
  await expect(page.locator('#saturationSlider')).toHaveValue('100');
});
