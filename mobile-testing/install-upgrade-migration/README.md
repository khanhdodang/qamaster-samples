# Install and upgrade migration / Cài đặt và di chuyển khi nâng cấp

Canonical lesson 403. Original synthetic BookCart exercise (MIT). Requires Node.js 22+; no installation dependencies, device, cloud account or network required. This model is NOT an Android/iOS automation run. / Bài tập BookCart giả lập nguyên bản (MIT). Cần Node.js 22+; không cần cài phụ thuộc, thiết bị, tài khoản đám mây hay mạng. Mô hình KHÔNG phải lần chạy tự động hóa Android/iOS.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** BookCart v1 snapshot has a draft cart and a language preference; v2 adds currency. Predict which fields survive and validate malformed input before committing.

1. Open this folder on a computer. Read `model.mjs` (the worked oracle) and the fixture inputs in `model.test.mjs`.
2. Predict the outcome for each named test, then run `node --test model.test.mjs`. Expected: 4 passing tests, 0 failures.
3. Compare your predictions with the worked solution: The v1 snapshot {version:1, cart:[{id:'B1',qty:2}], language:'vi'} migrates to v2 with currency 'VND', preserves cart/language and never mutates the snapshot. Missing cart or an unknown schema is rejected; the previous data remains intact.
4. Exercise: Change language to en and predict default currency; assert USD. Try malformed qty 0 and assert rejection without mutating the old snapshot. Add a new assertion or test, rerun, and record your reasoning.
5. Device follow-up (not executed here): On a sandbox build, make a cart in v1, update in place without clearing data, reopen and compare persisted fields. Record build and OS. A clean install is a separate case.

**Troubleshooting:** Confirm Node 22+, the current directory and exact file names; failed assertions are evidence to investigate, not a reason to weaken expected results. Label model output separately from device observations. Never use production accounts or private data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Snapshot BookCart v1 có giỏ nháp và tùy chọn ngôn ngữ; v2 bổ sung tiền tệ. Dự đoán trường giữ lại và xác minh đầu vào sai trước khi commit.

1. Mở thư mục này trên máy tính. Đọc `model.mjs` (oracle kiểm thử có lời giải) và dữ liệu fixture trong `model.test.mjs`.
2. Dự đoán kết quả từng test, sau đó chạy `node --test model.test.mjs`. Mong đợi: 4 test đạt, 0 lỗi.
3. So với lời giải: Snapshot v1 {version:1, cart:[{id:'B1',qty:2}], language:'vi'} chuyển sang v2 với currency 'VND', giữ giỏ/ngôn ngữ và không sửa snapshot gốc. Thiếu giỏ hoặc schema lạ bị từ chối; dữ liệu cũ còn nguyên.
4. Bài tập: Đổi ngôn ngữ en và dự đoán tiền tệ mặc định; assert USD. Thử qty sai 0 và assert bị từ chối, snapshot cũ không bị sửa. Thêm assertion hoặc test mới, chạy lại và ghi lý do.
5. Xác minh thiết bị (chưa chạy tại đây): Trên build sandbox, tạo giỏ trong v1, cập nhật tại chỗ không xóa dữ liệu, mở lại và so sánh trường lưu. Ghi build và OS. Cài mới là ca riêng.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp chính xác; assertion lỗi là bằng chứng cần điều tra, không phải lý do làm yếu kết quả mong đợi. Ghi riêng đầu ra mô hình và quan sát thiết bị. Không dùng tài khoản sản xuất hoặc dữ liệu riêng tư.
