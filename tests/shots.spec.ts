// Chụp nhanh mô phỏng của các bài để xem bằng mắt. Cách dùng: $env:SHOT='a1,a2'; npx playwright test tests/shots.spec.ts
import { expect, test } from '@playwright/test';

const codes = (process.env.SHOT ?? '').split(',').filter(Boolean);
const steps = Number(process.env.SHOT_STEPS ?? 12);

for (const code of codes) {
  test(`ảnh ${code}`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    await page.setViewportSize({ width: 1366, height: 900 });
    await page.goto('./#/dang-nhap');
    await page.getByLabel('Tên đăng nhập').fill('admin');
    await page.getByLabel('Mật khẩu', { exact: true }).fill('Admin@123');
    await page.getByRole('button', { name: 'Đăng nhập' }).click();
    await expect(page.getByRole('button', { name: 'Đăng xuất' })).toBeVisible();
    // SHOT_Q: tham số liên kết, ví dụ ?o=mode:pascal&b=20
    await page.goto(`./#/bai/${code}${process.env.SHOT_Q ?? ''}`);
    await expect(page.locator('#tu-kiem-tra')).toBeVisible();
    await page.locator('#mo-phong').scrollIntoViewIfNeeded();
    for (let i = 0; i < steps; i++) await page.keyboard.press('ArrowRight');
    // chờ hiệu ứng trượt của khung (0,3 s) chạy xong
    await page.waitForTimeout(400);
    await page.locator('#mo-phong').screenshot({ path: `build/screenshots/kiem-${code}.png` });
    await page.setViewportSize({ width: 360, height: 780 });
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(sw).toBeLessThanOrEqual(360);
    await page.locator('#mo-phong').screenshot({ path: `build/screenshots/kiem-${code}-dt.png` });
    await page.locator('#chay-tay').screenshot({ path: `build/screenshots/kiem-${code}-chaytay.png` });
    expect(errors).toEqual([]);
  });
}
