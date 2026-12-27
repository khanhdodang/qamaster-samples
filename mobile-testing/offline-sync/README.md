# Offline synchronization and lost acknowledgement / Đồng bộ offline và mất phản hồi

Canonical lesson 405 companion. Node.js 22+; dependency-free and loopback-only. No actual Android/iOS or native persistence verification is implied.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`fixture.mjs`](fixture.mjs) — Source or reference / Mã hoặc tài liệu.
- [`queue.mjs`](queue.mjs) — Source or reference / Mã hoặc tài liệu.
- [`queue.test.mjs`](queue.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

Objective: verify that reconnecting after an ambiguous write does not duplicate or silently overwrite user data.

1. Read queue.mjs. Enqueue a synthetic note with a stable ID. A sync while offline leaves it pending.
2. Run `node --test queue.test.mjs`. The fixture commits the first request, then deliberately drops the response.
3. Inspect the restart test: serialize and reload the pending snapshot, resend the same ID, verify one stored record and an empty queue after acknowledgement.
4. Exercise: change the restored note ID before retry. Predict the defect. Worked solution: two committed records result, because idempotency is keyed by the original ID. Preserve the stable ID across restart. For same-ID different payload, keep the pending item visible for resolution (409); do not silently overwrite.
5. Device follow-up: on a test build, save a draft offline, reconnect, background/terminate the app during sync and reopen. Compare visible status and server records. No device test was performed here.
   Troubleshooting: Node 22+, loopback permission, and no real endpoints. The snapshot simulates durable storage; this lab does not implement native storage or a general-purpose sync engine.

## Tiếng Việt

Mục tiêu: xác minh kết nối lại sau một thao tác ghi chưa rõ kết quả không tạo trùng hoặc âm thầm ghi đè dữ liệu.

1. Đọc queue.mjs. Đưa ghi chú giả lập vào hàng đợi với ID ổn định; đồng bộ khi offline giữ ghi chú chờ.
2. Chạy `node --test queue.test.mjs`. Fixture commit request đầu rồi cố tình ngắt phản hồi.
3. Xem test khởi động lại: serialize và nạp snapshot đang chờ, gửi lại cùng ID, xác minh chỉ một bản ghi lưu và hàng đợi rỗng sau xác nhận.
4. Bài tập: đổi ID ghi chú được khôi phục trước retry. Dự đoán lỗi. Lời giải: hai bản ghi được commit vì idempotency dựa vào ID ban đầu. Giữ ID qua restart. Nếu cùng ID khác nội dung, giữ mục chờ để giải quyết xung đột (409), không âm thầm ghi đè.
5. Xác minh thiết bị: trên bản test, lưu nháp offline, kết nối lại, đưa app xuống nền hoặc tắt trong lúc đồng bộ rồi mở lại. So sánh trạng thái hiển thị và bản ghi server. Chưa chạy trên thiết bị.
   Khắc phục: Node 22+, quyền loopback, không dùng endpoint thật. Snapshot mô phỏng lưu bền; lab không triển khai lưu trữ native hoặc bộ đồng bộ tổng quát.
