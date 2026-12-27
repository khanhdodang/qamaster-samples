# Synthetic storage privacy policy / Chính sách riêng tư lưu trữ giả lập

Canonical lesson 711. Original synthetic BookCart exercise (MIT). Requires Node.js 22+; no installation dependencies, device, cloud account or network required. This model is NOT an Android/iOS automation run. / Bài tập BookCart giả lập nguyên bản (MIT). Cần Node.js 22+; không cần cài phụ thuộc, thiết bị, tài khoản đám mây hay mạng. Mô hình KHÔNG phải lần chạy tự động hóa Android/iOS.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** A fictional app policy allows public display preferences in local storage, confidential session material only via approved secure adapter, and never exports confidential or transient data to backup. Classify records before storage and backup.

1. Open this folder on a computer. Read `model.mjs` (the worked oracle) and the fixture inputs in `model.test.mjs`.
2. Predict the outcome for each named test, then run `node --test model.test.mjs`. Expected: 4 passing tests, 0 failures.
3. Compare your predictions with the worked solution: theme preference may be local and exported; session material requires secure and cannot be exported; transient camera result remains memory only. Unknown classification and destination fail closed. No actual keystore or keychain proof.
4. Exercise: Change public preferences destination from local to log; assert denied. Backup excludes session and transient records even when their storage choice is valid. Add a new assertion or test, rerun, and record your reasoning.
5. Device follow-up (not executed here): Use synthetic data to inspect authorized test-build storage and exported backup, with approved platform techniques. Do not extract private app/user data, tokens or real credentials.

**Troubleshooting:** Confirm Node 22+, the current directory and exact file names; failed assertions are evidence to investigate, not a reason to weaken expected results. Label model output separately from device observations. Never use production accounts or private data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Chính sách app giả định cho phép tùy chọn hiển thị công khai trong lưu trữ cục bộ, dữ liệu phiên bí mật chỉ qua adapter bảo mật được duyệt, và không export dữ liệu bí mật hay tạm vào backup. Phân loại bản ghi trước lưu/backup.

1. Mở thư mục này trên máy tính. Đọc `model.mjs` (oracle kiểm thử có lời giải) và dữ liệu fixture trong `model.test.mjs`.
2. Dự đoán kết quả từng test, sau đó chạy `node --test model.test.mjs`. Mong đợi: 4 test đạt, 0 lỗi.
3. So với lời giải: Tùy chọn theme có thể local và export; dữ liệu phiên cần secure và không export; kết quả camera tạm chỉ ở memory. Phân loại và đích lạ bị từ chối. Không chứng minh keystore/keychain thật.
4. Bài tập: Đổi đích tùy chọn công khai từ local sang log; assert từ chối. Backup loại phiên và bản ghi tạm dù lưu hợp lệ. Thêm assertion hoặc test mới, chạy lại và ghi lý do.
5. Xác minh thiết bị (chưa chạy tại đây): Dùng dữ liệu giả lập xem lưu trữ build test được phép và backup export bằng kỹ thuật nền tảng được duyệt. Không trích dữ liệu app/người dùng riêng tư hoặc thông tin xác thực thật.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp chính xác; assertion lỗi là bằng chứng cần điều tra, không phải lý do làm yếu kết quả mong đợi. Ghi riêng đầu ra mô hình và quan sát thiết bị. Không dùng tài khoản sản xuất hoặc dữ liệu riêng tư.
