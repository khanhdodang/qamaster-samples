# Lesson 214 — Request and response TypeScript models

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`server.ts`](server.ts) — Source or reference / Mã hoặc tài liệu.
- [`src/`](src/) — Project files / Tệp liên quan.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Node.js 22+, npm. In this directory run `npm ci`, then `npx playwright test`. Only a synthetic loopback API on an ephemeral port is used; no browser install.

CreateProduct describes typed caller input. Product describes the consumer result. The client checks HTTP 201 and parses JSON as unknown; parseProduct enforces nonempty string id/name and optional string description at runtime. It projects consumed fields and tolerates unrelated additive provider fields.

Six expected tests: valid 201 without description; valid 201 with description and ignored providerRevision; three independent 201 response-drift variants (missing id, numeric name, null description) are observed directly and rejected by the typed client; server 400 invalid input is rejected before parsing. The explicit x-demo-response-shape header exists only on this local fixture to reproduce drift. A 201 can still violate the response contract. Do not replace the guard with a type assertion.

Troubleshooting: check exact response status first, then required fields and optional-field type; the error is a named contract diagnostic and does not dump the response payload. If local server fails to start, check Node and loopback permissions.

Practice: extend the local fixture to return an empty id string and verify a separate negative test; do not target a live API.

## Tiếng Việt

Node.js 22+, npm. Trong thư mục chạy `npm ci`, rồi `npx playwright test`. Chỉ dùng API loopback giả lập với cổng tự chọn; không cần cài trình duyệt.

CreateProduct mô tả input caller có kiểu. Product mô tả kết quả consumer. Client kiểm HTTP 201 và đọc JSON là unknown; parseProduct kiểm runtime id/name là chuỗi không rỗng, description nếu có là chuỗi. Chỉ lấy trường consumer dùng và cho phép provider bổ sung trường không liên quan.

Mong đợi sáu test: 201 hợp lệ thiếu description; 201 hợp lệ có description và bỏ qua providerRevision; ba biến thể drift 201 độc lập (thiếu id, name số, description null) được quan sát trực tiếp rồi client từ chối; input server từ chối 400 bị chặn trước parse. Header x-demo-response-shape chỉ có trong fixture cục bộ để tái hiện drift. 201 vẫn có thể vi phạm contract response. Không thay guard bằng ép kiểu.

Khắc phục: xem status chính xác trước, rồi trường bắt buộc và kiểu trường tùy chọn; lỗi nêu phần contract sai và không đổ toàn payload. Nếu server cục bộ không khởi động, kiểm Node và quyền loopback.

Thực hành: mở rộng fixture cục bộ trả id chuỗi rỗng và viết test âm riêng; không nhắm API thật.
