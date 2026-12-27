# Lesson 215 — Authentication fixture and token refresh

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`server.ts`](server.ts) — Source or reference / Mã hoặc tài liệu.
- [`src/`](src/) — Project files / Tệp liên quan.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Node.js 22+, npm. In this directory run `npm ci` then `npx playwright test`. The test uses only an isolated in-memory synthetic loopback server, no browser or real credentials.

One expected test: before login, missing authorization and client privateStatus return 401. Login obtains a synthetic current credential; protected GET returns 200 and {authenticated:true}. Refresh rotates it under this fixture's policy. The old credential must return 401 and {error:'unauthorized'}, missing authorization still returns 401, and the client and direct refreshed credential both return 200. The client validates token response shape before setting in-memory state. Assertions compare token properties as booleans to avoid printing token values.

This fixture invalidates the previous access token on rotation. Real OAuth systems may have different access/refresh token and expiry semantics; this example does not verify JWT signatures, real credentials, wall-clock expiration or production session revocation.

Troubleshooting: if old state still authorizes, inspect fixture token version and call order; if new client is rejected, check the refreshed state was applied. Record status/body error code, never token values or raw auth responses. Check loopback permissions if setup fails.

Practice: design an additional local fixture mode that denies a refresh, retaining the previous client state; assert behavior according to an explicit synthetic contract.

## Tiếng Việt

Node.js 22+, npm. Trong thư mục chạy `npm ci` rồi `npx playwright test`. Chỉ dùng server loopback giả lập bộ nhớ cô lập, không cần trình duyệt hoặc thông tin đăng nhập thật.

Mong đợi một test: trước đăng nhập, thiếu authorization và privateStatus của client trả 401. Đăng nhập nhận credential giả lập hiện tại; GET bảo vệ trả 200 và {authenticated:true}. Refresh xoay vòng theo chính sách fixture. Credential cũ phải trả 401 và {error:'unauthorized'}, thiếu authorization vẫn 401, client và credential mới dùng trực tiếp đều trả 200. Client kiểm dạng response token trước khi cập nhật state bộ nhớ. Assertion so thuộc tính token dạng boolean để không in giá trị token.

Fixture này vô hiệu access token trước khi xoay vòng. Hệ OAuth thật có thể có ngữ nghĩa access/refresh và thời hạn khác; mẫu không xác minh chữ ký JWT, credential thật, hết hạn theo đồng hồ hoặc thu hồi phiên production.

Khắc phục: nếu state cũ còn được cấp quyền, kiểm version token fixture và thứ tự gọi; nếu client mới bị từ chối, kiểm đã áp state refresh. Ghi status/mã lỗi, không ghi giá trị token hay raw auth response. Kiểm quyền loopback nếu setup lỗi.

Thực hành: thiết kế mode fixture cục bộ từ chối refresh và giữ state client trước đó; assertion theo contract giả lập rõ ràng.
