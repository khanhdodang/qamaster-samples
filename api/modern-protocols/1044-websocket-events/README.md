# Lesson 1044 — WebSocket testing: subscriptions, message order and close codes

Kiểm thử WebSocket: đăng ký, thứ tự thông điệp và mã đóng

## Project files / Tệp dự án

<!-- sample-project-files:start -->
- [`lab.test.mjs`](lab.test.mjs)
- [`package-lock.json`](package-lock.json)
- [`package.json`](package.json)
<!-- sample-project-files:end -->

## English

**Prerequisites:** Node.js 22+; npm ci. Only a local ephemeral WebSocket server.

**Run:** `npm test`

**Expected and verification:** Two tests passed: subscription ack, ordered stock updates and normal close 1000; invalid topic closes 1008 with no frames.

**Exercise and solution direction:** Change sequence 2 to sequence 1 in a copy. Exact ordered-frame assertion must fail; restore the fixture.

**Troubleshooting:** Register listeners before sending commands; assert application sequence, not only a successful handshake.

All examples use synthetic local fixtures and controlled inputs. No production system, credentials, paid model calls or live customer data.

## Tiếng Việt

**Điều kiện:** Node.js 22+; npm ci. Chỉ server WebSocket cục bộ port tạm.

**Chạy:** `npm test`

**Kết quả mong đợi và xác minh:** Hai test đạt: ack, cập nhật kho có thứ tự và đóng 1000; topic sai đóng 1008 không có frame.

**Bài tập và hướng giải:** Đổi seq 2 thành 1 trong bản sao. Assertion frame đúng thứ tự phải trượt; khôi phục.

**Khắc phục:** Đăng ký listener trước gửi lệnh; assert thứ tự nghiệp vụ, không chỉ handshake.

Chỉ fixture giả lập cục bộ và dữ liệu kiểm soát; không dùng hệ thống thật, thông tin xác thực, model trả phí hay dữ liệu khách thật.
