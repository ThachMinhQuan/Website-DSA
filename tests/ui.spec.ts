import { expect, test, type Page } from '@playwright/test';

const SHOTS = 'build/screenshots';
const LESSONS = ['b6', 'c6', 'e7', 'f15', 'g11'];

async function stepText(page: Page) {
  return page.locator('section[aria-label="Mô phỏng thuật toán"] .tabular-nums').first().innerText();
}

// Mỗi test là một trình duyệt mới: mật khẩu là mặc định, đăng nhập qua form.
async function dangNhap(page: Page, password = 'Admin@123') {
  await page.goto('./#/dang-nhap');
  await page.getByLabel('Tên đăng nhập').fill('admin');
  await page.getByLabel('Mật khẩu', { exact: true }).fill(password);
  await page.getByRole('button', { name: 'Đăng nhập' }).click();
  await expect(page.getByRole('button', { name: 'Đăng xuất' })).toBeVisible();
}

test.describe('đăng nhập', () => {
  test('chưa đăng nhập thì mọi trang chuyển về form, đăng nhập xong quay lại đúng trang', async ({ page }) => {
    await page.goto('./#/bai/b6');
    await expect(page.getByRole('heading', { name: 'Đăng nhập' })).toBeVisible();
    await page.getByLabel('Tên đăng nhập').fill('admin');
    await page.getByLabel('Mật khẩu', { exact: true }).fill('sai-mat-khau');
    await page.getByRole('button', { name: 'Đăng nhập' }).click();
    await expect(page.getByRole('alert')).toContainText('Sai tên đăng nhập hoặc mật khẩu');
    await page.getByLabel('Mật khẩu', { exact: true }).fill('Admin@123');
    await page.getByRole('button', { name: 'Đăng nhập' }).click();
    await expect(page.locator('#tu-kiem-tra')).toBeVisible();
    await page.setViewportSize({ width: 1366, height: 900 });
    await page.goto('./#/dang-nhap');
    await page.getByRole('button', { name: 'Đăng xuất' }).click();
    await page.screenshot({ path: `${SHOTS}/dang-nhap.png` });
  });

  test('đổi mật khẩu rồi đăng nhập lại bằng mật khẩu mới', async ({ page }) => {
    await dangNhap(page);
    await page.getByRole('link', { name: 'Tài khoản' }).click();
    await page.getByLabel('Mật khẩu hiện tại', { exact: true }).fill('Admin@123');
    await page.getByLabel('Mật khẩu mới', { exact: true }).fill('thay-quan-2026');
    await page.getByLabel('Nhập lại mật khẩu mới', { exact: true }).fill('thay-quan-2026');
    await page.getByRole('button', { name: 'Đổi mật khẩu' }).click();
    await expect(page.getByRole('status')).toContainText('Đã đổi mật khẩu');
    await page.screenshot({ path: `${SHOTS}/tai-khoan.png` });
    await page.getByRole('button', { name: 'Đăng xuất' }).click();
    await page.getByLabel('Tên đăng nhập').fill('admin');
    await page.getByLabel('Mật khẩu', { exact: true }).fill('Admin@123');
    await page.getByRole('button', { name: 'Đăng nhập' }).click();
    await expect(page.getByRole('alert')).toContainText('Sai');
    await dangNhap(page, 'thay-quan-2026');
  });
});

test.beforeEach(async ({ page }, info) => {
  if (info.titlePath.includes('đăng nhập')) return;
  await dangNhap(page);
});

test('trang chủ: mô phỏng chạy được bằng nút và bàn phím', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Xem thuật toán chạy');
  const sim = page.locator('section[aria-label="Mô phỏng thuật toán"]');
  await expect(sim).toBeVisible();
  expect(await stepText(page)).toMatch(/^1\//);
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  expect(await stepText(page)).toMatch(/^3\//);
  await page.keyboard.press('ArrowLeft');
  expect(await stepText(page)).toMatch(/^2\//);
  await expect(page.locator('.code-line.is-active').first()).toBeVisible();
  await page.screenshot({ path: `${SHOTS}/trang-chu-may-tinh.png`, fullPage: false });
});

for (const code of LESSONS) {
  test(`bài ${code}: đủ 12 mục, không lỗi, không cuộn ngang ở 360px`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    await page.setViewportSize({ width: 360, height: 780 });
    await page.goto(`./#/bai/${code}`);
    await expect(page.locator('#tu-kiem-tra')).toBeVisible();
    const h2 = await page.locator('article h2').allInnerTexts();
    expect(h2.length).toBe(12);
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(sw).toBeLessThanOrEqual(360);
    // Bấm chạy rồi dừng: bước phải tăng
    await page.getByRole('button', { name: 'Chạy (phím cách)' }).first().click();
    await page.waitForTimeout(2000);
    await page.getByRole('button', { name: 'Dừng (phím cách)' }).first().click();
    expect(Number((await stepText(page)).split('/')[0])).toBeGreaterThan(1);
    expect(errors).toEqual([]);
  });
}

test('nhập sai thì báo rõ chỗ sai', async ({ page }) => {
  await page.goto('./#/bai/b6');
  const box = page.locator('textarea').first();
  await box.fill('1 9 3\n4');
  await page.getByRole('button', { name: 'Chạy với dữ liệu này' }).click();
  await expect(page.getByText('dãy phải không giảm')).toBeVisible();
});

test('đồ thị: thêm đỉnh bằng chuột thì ô nhập đổi theo', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await page.goto('./#/bai/g11');
  await page.getByRole('button', { name: 'Sửa đồ thị bằng hình' }).click();
  await page.getByRole('button', { name: 'Thêm đỉnh' }).click();
  const area = page.getByRole('application', { name: 'Vùng sửa đồ thị' });
  await area.scrollIntoViewIfNeeded();
  const b = (await area.boundingBox())!;
  await page.mouse.click(b.x + b.width * 0.92, b.y + b.height * 0.88);
  await expect(page.locator('textarea').first()).toHaveValue(/^7 9 1/);
  await page.getByRole('button', { name: 'Xong, xem mô phỏng' }).click();
});

test('liên kết giữ dữ liệu và bước', async ({ page }) => {
  await page.goto(`./#/bai/b6?in=${encodeURIComponent('2 4 6 8\n6')}&o=mode:upper&b=3`);
  await expect(page.locator('textarea').first()).toHaveValue('2 4 6 8\n6');
  expect(await stepText(page)).toMatch(/^4\//);
});

test('ảnh chụp: máy tính và điện thoại, sáng và tối', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await page.goto('./#/bai/g11');
  await page.locator('#mo-phong').scrollIntoViewIfNeeded();
  for (let i = 0; i < 12; i++) await page.keyboard.press('ArrowRight');
  await page.locator('#mo-phong').screenshot({ path: `${SHOTS}/g11-may-tinh.png` });

  await page.goto('./#/bai/c6');
  await page.locator('#mo-phong').scrollIntoViewIfNeeded();
  for (let i = 0; i < 40; i++) await page.keyboard.press('ArrowRight');
  await page.locator('#mo-phong').screenshot({ path: `${SHOTS}/c6-may-tinh.png` });

  await page.goto('./#/bai/e7');
  await page.locator('#mo-phong').scrollIntoViewIfNeeded();
  for (let i = 0; i < 30; i++) await page.keyboard.press('ArrowRight');
  await page.locator('#mo-phong').screenshot({ path: `${SHOTS}/e7-may-tinh.png` });

  await page.goto('./#/bai/f15');
  await page.locator('#mo-phong').scrollIntoViewIfNeeded();
  await page.getByRole('button', { name: /16 phần tử/ }).click();
  await page.getByRole('button', { name: 'Đến cuối' }).click();
  await page.locator('#mo-phong').screenshot({ path: `${SHOTS}/f15-may-tinh.png` });

  await page.goto('./#/bai/b6');
  await page.screenshot({ path: `${SHOTS}/b6-dau-trang-may-tinh.png` });

  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto('./');
  await page.screenshot({ path: `${SHOTS}/trang-chu-dien-thoai.png`, fullPage: true });
  await page.goto('./#/bai/g11');
  await page.locator('#mo-phong').scrollIntoViewIfNeeded();
  for (let i = 0; i < 8; i++) await page.keyboard.press('ArrowRight');
  await page.locator('#mo-phong').screenshot({ path: `${SHOTS}/g11-dien-thoai.png` });

  await page.getByRole('button', { name: 'Giao diện tối' }).click();
  await page.setViewportSize({ width: 1366, height: 900 });
  await page.goto('./#/bai/f15');
  await page.locator('#mo-phong').scrollIntoViewIfNeeded();
  for (let i = 0; i < 20; i++) await page.keyboard.press('ArrowRight');
  await page.locator('#mo-phong').screenshot({ path: `${SHOTS}/f15-toi.png` });
  await page.goto('./#/danh-muc');
  await page.screenshot({ path: `${SHOTS}/danh-muc-toi.png` });
});
