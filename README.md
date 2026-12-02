# QA Automation — Playwright (JavaScript)

Project portfolio cho Tri — QA 3+ năm đang chuyển sang Automation.
Test site: https://www.saucedemo.com (demo e-commerce chuẩn cho phỏng vấn QA)
API demo: https://jsonplaceholder.typicode.com

## Có gì trong project này

- **Page Object Model (POM):** `pages/LoginPage.js`, `pages/InventoryPage.js`, `pages/CartPage.js` — locator và hành động tách khỏi test, đúng thứ JD KMS / Saigon Technology / EPAM hỏi.
- **UI tests — 8 test:**
  - `tests/login.spec.js` (3 test): login đúng, locked_out_user, sai password
  - `tests/inventory-cart.spec.js` (4 test): thêm 2 món, kiểm tra giỏ, xóa 1 món, sort A-Z / Z-A
  - `tests/checkout.spec.js` (1 test): end-to-end login → giỏ → checkout → "Thank you for your order!"
- **API tests — 4 test:** `tests/api.spec.js` — GET post/user, POST tạo mới, GET 404. Không cần UI.
- **CI:** `.github/workflows/playwright.yml` — push lên GitHub là tự chạy test, có report để gửi kèm CV.

Tổng: **12 test** chạy được ngay, không cần viết thêm.

## Cài đặt trên laptop Acer (Windows)

1. Cài **Node.js LTS** từ nodejs.org — chọn LTS, cứ Next. Kiểm tra:
   ```
   node -v
   npm -v
   ```
   Phải ra số version, vd `v20.x` trở lên là được.
2. Cài **VS Code** + extension **Playwright Test for VS Code** (của Microsoft).
3. Mở thư mục này bằng VS Code, mở Terminal (Ctrl + `), chạy:
   ```
   npm install
   npx playwright install chromium
   ```
4. Chạy thử:
   ```
   npx playwright test
   npx playwright show-report
   ```
   Lần đầu chạy sẽ tải browser, hơi lâu — chờ xong. Nếu thấy `12 passed` là xong Bài 1.

## Các lệnh hay dùng

```
npm test                 # chạy hết
npm run test:login       # chỉ test login
npm run test:cart        # chỉ test giỏ hàng
npm run test:api         # chỉ test API
npm run test:headed      # chạy hiện browser lên, nhìn được từng bước
npx playwright test --ui # mở giao diện Playwright, bấm chạy từng test
```

## Cách đưa lên GitHub (để ghi vào CV)

```
git init
git add .
git commit -m "Playwright automation: login, cart, checkout + API"
git branch -M main
git remote add origin https://github.com/TriTrinh2511/qa-automation-playwright.git
git push -u origin main
```

Sau đó vào tab **Actions** trên GitHub sẽ thấy test tự chạy. Link repo này ghi vào CV ở mục Projects.

## Ghi vào CV như thế nào — trung thực, không bịa

> **Playwright Automation Project (Personal, Dec 2026) — github.com/TriTrinh2511/qa-automation-playwright**
> - Built 12 automated tests (UI + API) with Playwright + JavaScript using Page Object Model for SauceDemo.
> - Covered login, cart, sorting, end-to-end checkout, and API CRUD validation (GET/POST, status + body).
> - Set up GitHub Actions CI to run tests on every push with HTML report and screenshots on failure.

Đừng ghi "3 năm Playwright" — ghi "Personal project, Dec 2026" là nhà tuyển dụng hiểu Tri đang chuyển đổi thật.
