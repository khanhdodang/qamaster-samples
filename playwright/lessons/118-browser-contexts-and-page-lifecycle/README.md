# Lesson 118 — Browser contexts and page lifecycle

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`playwright.config.ts`](playwright.config.ts) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Use Node.js 22+, npm and Chromium. From this directory:

```sh
npm ci
npx playwright install chromium
npx playwright test
```

An authorized compatible local Chromium executable may be supplied with `CHROMIUM_PATH`; the default is Playwright-managed Chromium.

The two contexts intercept all requests to the reserved demo origin; unexpected requests are aborted. The same-origin pages in the first context share localStorage and cookies. The independent second context starts empty and can store its own synthetic value, without replacing the first context's state. Closing one page leaves its peer usable; closing the first context closes its peer while the second context remains usable. Both contexts are closed even on failure.

Expected: one passing test verifying the values alpha and beta, isolated cookie/state, and page/context closure. No real login, external data or persistent profile is involved.

Troubleshoot: verify both pages use the same exact origin, the mock route is installed before navigation, and each independent session uses `browser.newContext()`. Closing a tab is not closing its context.

Practice: create a second page in the other context and verify beta is available there. Keep the alpha and beta assertions distinct; preserve cleanup.

## Tiếng Việt

Dùng Node.js 22+, npm và Chromium. Chạy ba lệnh trên trong thư mục này. Có thể đặt `CHROMIUM_PATH` cho Chromium cục bộ tương thích được phép; mặc định dùng Chromium do Playwright quản lý.

Hai context chặn mọi request tới origin demo dành riêng; request ngoài dự kiến bị abort. Các page cùng origin trong context đầu chia sẻ localStorage và cookie. Context thứ hai độc lập bắt đầu rỗng rồi lưu giá trị giả lập riêng mà không thay state context đầu. Đóng một page vẫn giữ page cùng context dùng được; đóng context đầu đóng page còn lại nhưng context thứ hai vẫn dùng được. Cả hai context được đóng kể cả khi test lỗi.

Mong đợi: một test đạt, xác minh alpha và beta, cách ly cookie/state và vòng đời page/context. Không đăng nhập thật, dữ liệu bên ngoài hoặc profile lưu lâu dài.

Khắc phục: xác nhận hai page có đúng cùng origin, mock route cài trước điều hướng và mỗi phiên độc lập dùng `browser.newContext()`. Đóng tab không đồng nghĩa đóng context.

Thực hành: tạo page thứ hai trong context còn lại và kiểm beta có ở đó. Giữ assertion alpha và beta riêng; giữ dọn dẹp.
