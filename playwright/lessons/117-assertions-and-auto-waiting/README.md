# Lesson 117 — Assertions and auto-waiting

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

If your authorized local environment already provides a compatible Chromium executable, set `CHROMIUM_PATH` to its absolute path and use the same test command. The default configuration uses Playwright-managed Chromium.

The order-review fixture is a local data URL. Confirm is disabled initially, Prepare order enables it after a short fixture timer, and Confirm changes the status asynchronously to Order confirmed. The test does not wait using a fixed sleep or force the click. It uses locator actionability and a web-first text assertion.

Expected: one passing test, with disabled initial/final button state and the final status exactly `Order confirmed`. This is a fixture model, not live order processing or a performance benchmark.

Troubleshoot: if the click times out, check whether the fixture's prepare handler enables Confirm. If the assertion times out, inspect the status and confirm handler. Increase no timeout simply to conceal a missing transition.

Practice: remove the fixture's final status update and observe the assertion fail. Restore that update and rerun. A successful click alone is not sufficient evidence.

## Tiếng Việt

Dùng Node.js 22+, npm và Chromium. Chạy ba lệnh trên trong thư mục này. Nếu môi trường cục bộ được phép đã có Chromium tương thích, đặt `CHROMIUM_PATH` thành đường dẫn tuyệt đối tới executable và chạy cùng lệnh test. Mặc định dùng Chromium do Playwright quản lý.

Fixture xem lại đơn là data URL cục bộ. Confirm ban đầu bị vô hiệu hóa; Prepare order bật nút sau timer ngắn của fixture; Confirm đổi status bất đồng bộ thành Order confirmed. Test không chờ bằng sleep cố định hay ép click, mà dùng khả năng thao tác của locator và assertion tự thử lại.

Mong đợi: một test đạt, nút disabled ở đầu/cuối và status cuối đúng `Order confirmed`. Đây là mô hình fixture, không phải xử lý đơn thật hoặc benchmark hiệu năng.

Khắc phục: nếu click timeout, kiểm handler prepare có bật Confirm không. Nếu assertion timeout, xem status và handler confirm. Không tăng timeout chỉ để che trạng thái không đổi.

Thực hành: bỏ cập nhật status cuối của fixture và quan sát assertion thất bại. Khôi phục rồi chạy lại. Chỉ click thành công chưa đủ bằng chứng.
