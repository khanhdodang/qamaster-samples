# Lesson 132 — Visual and accessibility checks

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

If an authorized local environment provides a compatible Chromium binary, set `CHROMIUM_PATH` to the absolute executable path and use the same test command. The default is Playwright-managed Chromium.

### Visual check

The reference HTML independently specifies the intended checkout design; the candidate is a separate implementation using a stylesheet. Both are local and rendered in the same 800×600, scale-1 Chromium run. The test compares decoded RGBA pixels in the two 280×184 panel screenshots, rather than PNG encoding bytes. It expects zero different pixels. No generated PNG baseline, first-run acceptance, network resource or snapshot-update command is required.

The negative control changes the candidate background without changing its semantic heading and expects nonzero differing pixels. Restoring the candidate CSS must return the count to zero against the original reference. The oracle is not overwritten by the candidate.

### Accessibility check

Find the heading, email field and submit button by semantic role/name. Temporarily disconnect the visible label and prove the named textbox no longer resolves; reconnect it. Tab must focus the email field then Submit, with the configured solid 2px outline. This is a small keyboard and semantic-name check, not a full WCAG evaluation or screen-reader test.

Expected: two passing tests, covering reference match, visual mismatch, restoration, accessible-name loss/restoration and keyboard focus. These are deterministic local fixture checks. Actual product visual compatibility and device accessibility remain separate.

Troubleshooting: if the visual comparison fails, inspect reference/candidate dimensions, CSS and decoded mismatch count; keep reference and candidate independent. Do not update the reference simply to hide a regression. If focus or name checks fail, inspect the label association, keyboard order and focus-visible rule. Install Chromium dependencies if launch fails.

Practice: change only the candidate button color and predict whether the zero-difference assertion fails; restore the candidate. Then remove the candidate label's for attribute and predict the role locator result. Restore the label.

## Tiếng Việt

Dùng Node.js 22+, npm và Chromium. Chạy ba lệnh trên trong thư mục này. Nếu môi trường cục bộ được phép đã có Chromium tương thích, đặt `CHROMIUM_PATH` là đường dẫn tuyệt đối tới executable và chạy cùng lệnh test; mặc định dùng Chromium do Playwright quản lý.

### Kiểm tra hình ảnh

HTML tham chiếu mô tả độc lập thiết kế checkout mong muốn; candidate là triển khai riêng dùng stylesheet. Cả hai dựng cục bộ trong cùng lần chạy Chromium 800×600, tỷ lệ 1. Test so pixel RGBA đã giải mã từ hai ảnh panel 280×184 thay vì so byte mã hóa PNG, mong số pixel khác bằng 0. Không cần baseline PNG sinh sẵn, chấp nhận ảnh lần đầu, tài nguyên mạng hoặc lệnh cập nhật snapshot.

Đối chứng âm đổi màu nền candidate nhưng giữ heading ngữ nghĩa, mong số pixel khác lớn hơn 0. Khôi phục CSS candidate phải đưa số khác về 0 khi so với tham chiếu ban đầu. Không ghi đè chuẩn mong đợi từ candidate.

### Kiểm tra khả năng truy cập

Tìm heading, trường email và nút submit bằng role/tên ngữ nghĩa. Tạm ngắt liên kết nhãn hiển thị để chứng minh không còn tìm textbox theo tên, rồi gắn lại. Tab phải focus trường email rồi Submit, với outline solid 2px đã định. Đây chỉ là kiểm bàn phím và tên ngữ nghĩa nhỏ, không phải đánh giá WCAG đầy đủ hoặc test screen reader.

Mong đợi: hai test đạt, bao phủ khớp tham chiếu, khác biệt hình ảnh, khôi phục, mất/khôi phục tên truy cập và focus bàn phím. Đây là kiểm tra fixture xác định cục bộ; tương thích hình ảnh sản phẩm và khả năng truy cập thiết bị thật cần kiểm riêng.

Khắc phục: nếu so hình ảnh lỗi, xem kích thước tham chiếu/candidate, CSS và số pixel khác sau giải mã; giữ tham chiếu độc lập với candidate. Không cập nhật tham chiếu chỉ để che hồi quy. Nếu focus hoặc tên lỗi, kiểm liên kết nhãn, thứ tự bàn phím và quy tắc focus-visible. Cài phụ thuộc Chromium nếu không khởi chạy được.

Thực hành: chỉ đổi màu nút candidate và dự đoán assertion số khác bằng 0 có lỗi không; khôi phục candidate. Sau đó xóa thuộc tính for của nhãn candidate và dự đoán kết quả role locator. Khôi phục nhãn.
