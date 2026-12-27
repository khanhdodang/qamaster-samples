# Evidence correlation without sensitive fields / Tương quan bằng chứng không dữ liệu nhạy cảm

Canonical lesson 708. Original synthetic BookCart exercise (MIT). Requires Node.js 22+; no installation dependencies, device, cloud account or network required. This model is NOT an Android/iOS automation run. / Bài tập BookCart giả lập nguyên bản (MIT). Cần Node.js 22+; không cần cài phụ thuộc, thiết bị, tài khoản đám mây hay mạng. Mô hình KHÔNG phải lần chạy tự động hóa Android/iOS.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** Three synthetic mobile log rows contain run ID, event ID, monotonic time, outcome and extra sensitive-like fields. Produce an allowlisted report for R1 and order by time/ID.

1. Open this folder on a computer. Read `model.mjs` (the worked oracle) and the fixture inputs in `model.test.mjs`.
2. Predict the outcome for each named test, then run `node --test model.test.mjs`. Expected: 4 passing tests, 0 failures.
3. Compare your predictions with the worked solution: R1 report contains only runId, eventId, timeMs and result; unrelated R2 is excluded. Reject duplicate event IDs, nonfinite timestamps and unknown outcomes. Raw extra fields never enter report.
4. Exercise: Add a row with extra contact and payload fields; assert output fields remain allowlisted and source rows are not mutated. Add a new assertion or test, rerun, and record your reasoning.
5. Device follow-up (not executed here): Collect only authorized test-build logs and synthetic IDs. Record issue, build and device; redact screenshots/video separately. The model is not a general sanitization guarantee.

**Troubleshooting:** Confirm Node 22+, the current directory and exact file names; failed assertions are evidence to investigate, not a reason to weaken expected results. Label model output separately from device observations. Never use production accounts or private data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Ba dòng log di động giả lập chứa run ID, event ID, thời gian đơn điệu, kết quả và trường thừa mô phỏng nhạy cảm. Tạo báo cáo theo allowlist cho R1, sắp theo thời gian/ID.

1. Mở thư mục này trên máy tính. Đọc `model.mjs` (oracle kiểm thử có lời giải) và dữ liệu fixture trong `model.test.mjs`.
2. Dự đoán kết quả từng test, sau đó chạy `node --test model.test.mjs`. Mong đợi: 4 test đạt, 0 lỗi.
3. So với lời giải: Báo cáo R1 chỉ chứa runId, eventId, timeMs và result; loại R2. Từ chối ID event trùng, timestamp không hữu hạn và kết quả lạ. Trường thừa thô không vào báo cáo.
4. Bài tập: Thêm dòng có trường contact và payload thừa; assert đầu ra vẫn theo allowlist và dòng gốc không bị sửa. Thêm assertion hoặc test mới, chạy lại và ghi lý do.
5. Xác minh thiết bị (chưa chạy tại đây): Chỉ thu log build test được phép và ID giả lập. Ghi issue, build và thiết bị; che ảnh/video riêng. Mô hình không bảo đảm làm sạch tổng quát.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp chính xác; assertion lỗi là bằng chứng cần điều tra, không phải lý do làm yếu kết quả mong đợi. Ghi riêng đầu ra mô hình và quan sát thiết bị. Không dùng tài khoản sản xuất hoặc dữ liệu riêng tư.
