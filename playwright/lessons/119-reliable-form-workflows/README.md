# Lesson 119 — Reliable form workflows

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

The local form has labelled required Email and Quantity fields with quantity limited to whole numbers 1–5. Inline invalid feedback is deterministic: invalid fields have aria-invalid, the first invalid field receives focus, and the form remains Not submitted. After correction the exact email and quantity appear in the accepted status. A separate test checks 6 is rejected and 5 is accepted from a new page fixture. The submit handler only changes local text; no order or server submission is made.

Expected: two passing tests covering invalid-then-valid input and upper quantity boundary. They check field errors, focus, status and actual accepted values; no external checkout or real email is used.

Troubleshoot: if a field is not located, inspect its label and semantic textbox/spinbutton role. If errors do not clear, check the validation handler and current aria-invalid values; do not bypass submit validation.

Practice: add a test for fractional quantity 2.5 and minimum boundary 1. Expect rejection for 2.5 and acceptance for 1; use a fresh page.

## Tiếng Việt

Dùng Node.js 22+, npm và Chromium. Chạy ba lệnh trên trong thư mục này. Có thể đặt `CHROMIUM_PATH` cho Chromium cục bộ tương thích được phép; mặc định dùng Chromium do Playwright quản lý.

Form cục bộ có trường Email, Quantity bắt buộc với nhãn, số lượng chỉ chấp nhận số nguyên 1–5. Phản hồi lỗi tại trường có tính xác định: trường sai có aria-invalid, focus vào trường sai đầu và form vẫn Not submitted. Sau sửa, status chấp nhận hiển thị đúng email và số lượng. Test riêng kiểm 6 bị từ chối và 5 được chấp nhận từ page fixture mới. Handler submit chỉ đổi chữ cục bộ, không tạo đơn hoặc gửi server.

Mong đợi: hai test đạt bao phủ dữ liệu sai rồi đúng và ranh giới trên của số lượng. Kiểm lỗi trường, focus, status và giá trị chấp nhận thực tế; không checkout ngoài hoặc email thật.

Khắc phục: nếu không tìm thấy trường, kiểm nhãn và role textbox/spinbutton. Nếu lỗi không xóa, kiểm handler validation và aria-invalid hiện tại; không bỏ qua validation submit.

Thực hành: thêm test số lượng lẻ 2.5 và ranh giới dưới 1. Mong 2.5 bị từ chối, 1 được chấp nhận; dùng page mới.
