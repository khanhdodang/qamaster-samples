# Lesson 212 — APIRequestContext lifecycle and isolation

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`server.ts`](server.ts) — Source or reference / Mã hoặc tài liệu.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Node.js 22+, npm. From this directory run `npm ci` and `npx playwright test`. The test fixture starts its own synthetic HTTP server on 127.0.0.1 with an ephemeral port and closes it in finally. No browser install or real credentials.

Two tests are expected:

1. Contexts A and B begin with no cookie. Posting alpha to the synthetic /context-session route changes only A; B stays empty until it sets beta. Invalid input returns 400 without changing alpha. Explicitly importing A's storageState creates a clone with alpha, an explicitly empty context has no cookie, and a disposed context rejects a new request.
2. Both independently created contexts see the same server-owned Apple row and Pear created by A. Cookies remain empty. Client isolation is not database/record isolation: use separate owned fixture records/server fixtures for that.

The cookie route is a local state model, not auth or a secure production session scheme. The server/context state is in-memory; no storageState file is written.

Troubleshooting: if state leaks, confirm each newContext has independent options; only the clone intentionally imports captured state. Check loopback bind permission and dispose each context in finally. Do not treat a shared server row as client state leakage.

Practice: snapshot the beta context, create another clone and assert beta; then dispose it. Keep the original shared-record expectation separate.

## Tiếng Việt

Node.js 22+, npm. Trong thư mục chạy `npm ci` và `npx playwright test`. Fixture dựng HTTP server giả lập trên 127.0.0.1 với cổng tự chọn rồi đóng trong finally. Không cần cài trình duyệt hoặc thông tin đăng nhập thật.

Mong đợi hai test:

1. Context A và B bắt đầu không cookie. POST alpha tới route /context-session giả lập chỉ đổi A; B rỗng đến khi đặt beta. Input sai trả 400 không đổi alpha. Import rõ storageState của A tạo clone có alpha, context rỗng không có cookie và context đã dispose từ chối request mới.
2. Hai context độc lập vẫn thấy bản ghi server Apple và Pear do A tạo. Cookie vẫn rỗng. Cách ly client không phải cách ly database/bản ghi: dùng record có chủ sở hữu hoặc server fixture riêng.

Route cookie là mô hình state cục bộ, không phải auth hay cơ chế session production an toàn. State server/context nằm bộ nhớ; không ghi file storageState.

Khắc phục: nếu lẫn state, xác nhận mỗi newContext có option độc lập; chỉ clone cố ý import state. Kiểm quyền bind loopback và dispose từng context trong finally. Không coi bản ghi server dùng chung là rò rỉ state client.

Thực hành: snapshot context beta, tạo clone khác và kiểm beta; rồi dispose. Giữ mong đợi bản ghi server chung riêng biệt.
