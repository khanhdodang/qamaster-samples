# Lifecycle and pending checkout / Vòng đời và thanh toán đang chờ

Canonical lesson 406. Original synthetic BookCart exercise (MIT). Requires Node.js 22+; no installation dependencies, device, cloud account or network required. This model is NOT an Android/iOS automation run. / Bài tập BookCart giả lập nguyên bản (MIT). Cần Node.js 22+; không cần cài phụ thuộc, thiết bị, tài khoản đám mây hay mạng. Mô hình KHÔNG phải lần chạy tự động hóa Android/iOS.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** BookCart records a draft and stable request ID before submitting. Simulate background, process loss and resume with an unresolved request; differentiate restart from a new submission.

1. Open this folder on a computer. Read `model.mjs` (the worked oracle) and the fixture inputs in `model.test.mjs`.
2. Predict the outcome for each named test, then run `node --test model.test.mjs`. Expected: 4 passing tests, 0 failures.
3. Compare your predictions with the worked solution: After SUBMIT T7, background and terminate keep persisted T7 and draft in this model. Resume queries T7; confirmation clears pending state only if the same ID returns. No duplicate submit is accepted while pending.
4. Exercise: Inject confirmation with ID T8 while T7 is pending; assert no state change. Then confirm T7 and assert one order reference. Add a new assertion or test, rerun, and record your reasoning.
5. Device follow-up (not executed here): On a sandbox device, start checkout, return Home during request, reopen, optionally terminate and relaunch. Compare UI with sandbox records; process termination persistence must match the app contract.

**Troubleshooting:** Confirm Node 22+, the current directory and exact file names; failed assertions are evidence to investigate, not a reason to weaken expected results. Label model output separately from device observations. Never use production accounts or private data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** BookCart lưu nháp và ID yêu cầu ổn định trước khi gửi. Mô phỏng xuống nền, mất tiến trình và mở lại khi yêu cầu chưa rõ; phân biệt restart với gửi mới.

1. Mở thư mục này trên máy tính. Đọc `model.mjs` (oracle kiểm thử có lời giải) và dữ liệu fixture trong `model.test.mjs`.
2. Dự đoán kết quả từng test, sau đó chạy `node --test model.test.mjs`. Mong đợi: 4 test đạt, 0 lỗi.
3. So với lời giải: Sau SUBMIT T7, xuống nền và kết thúc giữ T7 và nháp đã lưu trong mô hình. Mở lại truy vấn T7; chỉ xóa trạng thái chờ nếu xác nhận đúng ID. Không nhận gửi trùng khi đang chờ.
4. Bài tập: Tiêm xác nhận ID T8 khi T7 đang chờ; assert không đổi trạng thái. Sau đó xác nhận T7 và assert đúng một tham chiếu đơn. Thêm assertion hoặc test mới, chạy lại và ghi lý do.
5. Xác minh thiết bị (chưa chạy tại đây): Trên thiết bị sandbox, bắt đầu thanh toán, về Home trong request, mở lại, tùy chọn tắt tiến trình/mở lại. So UI với bản ghi sandbox; lưu khi tiến trình kết thúc phải theo hợp đồng app.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp chính xác; assertion lỗi là bằng chứng cần điều tra, không phải lý do làm yếu kết quả mong đợi. Ghi riêng đầu ra mô hình và quan sát thiết bị. Không dùng tài khoản sản xuất hoặc dữ liệu riêng tư.
