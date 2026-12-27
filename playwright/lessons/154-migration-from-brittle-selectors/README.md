# Lesson 154 — Migration from brittle selectors

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`playwright.config.ts`](playwright.config.ts) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Use Node.js 22+, npm and Chromium. In this directory:

```sh
npm ci
npx playwright install chromium
npx playwright test
```

If an authorized local environment already has a compatible Chromium executable, set `CHROMIUM_PATH` to its absolute path. Otherwise use the Playwright-managed browser.

The local checkout-action fixture has exactly two business actions, Save and Cancel, each writing its own status. The original layout orders Save then Cancel; the reordered layout orders Cancel then Save. All handlers and accessible names stay the same. No external application, real order or data is involved.

Expected: two passing tests.

1. Original: `.actions > button:first-child` resolves to Save and clicking it writes Saved. `getByRole('button', { name: 'Save', exact: true })` selects Save as well; after Cancel resets the status to Cancelled, clicking the exact Save role restores Saved.
2. Reordered: the same positional selector still resolves to exactly one element, but its text is Cancel, and clicking produces Cancelled. The test asserts that known mismatch and wrong benign outcome rather than failing intentionally. The unchanged role/name locator still resolves uniquely to Save and writes Saved.

The observable status, not locator resolution alone, establishes the intended action. A uniquely matched locator can still be wrong.

Troubleshooting: if the expected result differs, inspect the action order, button names and independent data-action handlers. Do not repair the brittle path by changing first-child to second-child; that creates a new position dependency. Real-world accessibility and application flows require separate verification.

Practice: add a Help button before both actions in a third local variant. Predict the old selector's target, then test its handler outcome and show that the same exact Save role continues to produce Saved.

## Tiếng Việt

Dùng Node.js 22+, npm và Chromium. Chạy ba lệnh trên trong thư mục này. Nếu môi trường cục bộ được phép đã có Chromium tương thích, đặt `CHROMIUM_PATH` thành đường dẫn tuyệt đối executable. Nếu không, dùng browser do Playwright quản lý.

Fixture thao tác checkout cục bộ có đúng hai thao tác nghiệp vụ Save và Cancel, mỗi thao tác ghi status riêng. Bố cục gốc xếp Save rồi Cancel; bố cục đổi thứ tự xếp Cancel rồi Save. Mọi handler và tên truy cập giữ nguyên. Không dùng ứng dụng bên ngoài, đơn thật hoặc dữ liệu thật.

Mong đợi: hai test đạt.

1. Gốc: `.actions > button:first-child` chọn Save và nhấn ghi Saved. `getByRole('button', { name: 'Save', exact: true })` cũng chọn Save; sau khi Cancel đổi status thành Cancelled, nhấn đúng role Save khôi phục Saved.
2. Đổi thứ tự: selector vị trí vẫn chọn đúng một phần tử nhưng chữ là Cancel, nhấn cho kết quả Cancelled. Test xác nhận sai khác và kết quả sai nhưng vô hại đã biết thay vì cố ý fail. Locator role/tên không thay đổi vẫn tìm đúng một nút Save và ghi Saved.

Status quan sát được, không phải chỉ việc tìm ra locator, là bằng chứng cho thao tác mong muốn. Locator chọn duy nhất vẫn có thể chọn sai.

Khắc phục: nếu kết quả khác, xem thứ tự thao tác, tên nút và handler data-action độc lập. Không sửa đường dẫn dễ vỡ bằng đổi first-child thành second-child; như vậy lại phụ thuộc vị trí. Luồng ứng dụng thật và khả năng truy cập cần xác minh riêng.

Thực hành: thêm nút Help trước hai thao tác trong biến thể cục bộ thứ ba. Dự đoán selector cũ chọn nút nào, kiểm kết quả handler của nó và chứng minh role Save chính xác vẫn cho Saved.
