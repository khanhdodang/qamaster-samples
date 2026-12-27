# Lesson 116 — Accessible locators and selector contracts / Locator dễ tiếp cận và hợp đồng selector

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`playwright.config.ts`](playwright.config.ts) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

**Objective:** identify stable, user-visible roles and names on a synthetic page without relying on CSS implementation details.

**Prerequisites:** Node.js 22+, npm and Playwright-managed Chromium. Run from this directory:

```sh
npm ci
npx playwright install chromium
npx playwright test
```

**Expected result:** one passing test. The page title is QA Masterclass Sample, the heading Accessible locators is visible, and the Save button is enabled. The example uses a local data URL, not a real website.

**Exercise and solution:** change the fixture button name to Submit without changing the locator. Predict that the Save assertion fails; then update the locator to Submit and rerun. Restore the sample afterward. The accessible name is part of the selector contract.

**Troubleshooting:** verify Chromium is installed, run in this project directory, and compare the actual role and accessible name with the expected locator. Do not silence failing assertions by forcing interaction.

## Tiếng Việt

**Mục tiêu:** dùng role và tên dễ tiếp cận ổn định trên trang giả lập thay vì phụ thuộc vào chi tiết CSS.

**Điều kiện:** Node.js 22+, npm và Chromium do Playwright quản lý. Chạy ba lệnh ở trên trong thư mục này.

**Kết quả mong đợi:** một test đạt. Tiêu đề là QA Masterclass Sample, heading Accessible locators hiển thị và nút Save được bật. Ví dụ dùng data URL cục bộ, không phải website thật.

**Bài tập và lời giải:** đổi tên nút trong fixture thành Submit nhưng giữ locator Save. Dự đoán assertion Save thất bại, sau đó đổi locator sang Submit và chạy lại. Hoàn nguyên mẫu sau khi thực hành. Tên dễ tiếp cận là một phần hợp đồng selector.

**Khắc phục:** kiểm tra Chromium, thư mục đang chạy và so sánh role/tên thực tế với locator mong đợi. Không ép tương tác để che assertion lỗi.
