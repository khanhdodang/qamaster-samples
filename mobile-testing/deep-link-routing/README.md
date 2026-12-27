# Validated deep link routing / Điều hướng deep link đã xác minh

Canonical lesson 694. Original synthetic BookCart exercise (MIT). Requires Node.js 22+; no installation dependencies, device, cloud account or network required. This model is NOT an Android/iOS automation run. / Bài tập BookCart giả lập nguyên bản (MIT). Cần Node.js 22+; không cần cài phụ thuộc, thiết bị, tài khoản đám mây hay mạng. Mô hình KHÔNG phải lần chạy tự động hóa Android/iOS.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** BookCart demo accepts only bookcart://order/O7 style links. Check parsing, unsupported targets and authorization before showing an order; URL acceptance is not proof of authentication.

1. Open this folder on a computer. Read `model.mjs` (the worked oracle) and the fixture inputs in `model.test.mjs`.
2. Predict the outcome for each named test, then run `node --test model.test.mjs`. Expected: 4 passing tests, 0 failures.
3. Compare your predictions with the worked solution: bookcart://order/O7 routes only if O7 is in the synthetic authorized order set. O8 is forbidden, query/fragment/encoded path/trailing segments are rejected. Other schemes cannot trigger route.
4. Exercise: Add O8 to the allowed set and assert navigation; keep malformed URLs rejected regardless of authorization. Add a new assertion or test, rerun, and record your reasoning.
5. Device follow-up (not executed here): On test build with registered links, open valid, invalid and unauthorized fixture links; verify signed-out behavior against product requirements and no protected details before authentication.

**Troubleshooting:** Confirm Node 22+, the current directory and exact file names; failed assertions are evidence to investigate, not a reason to weaken expected results. Label model output separately from device observations. Never use production accounts or private data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Demo BookCart chỉ chấp nhận link dạng bookcart://order/O7. Kiểm tra parse, đích không hỗ trợ và phân quyền trước khi hiện đơn; chấp nhận URL không chứng minh xác thực.

1. Mở thư mục này trên máy tính. Đọc `model.mjs` (oracle kiểm thử có lời giải) và dữ liệu fixture trong `model.test.mjs`.
2. Dự đoán kết quả từng test, sau đó chạy `node --test model.test.mjs`. Mong đợi: 4 test đạt, 0 lỗi.
3. So với lời giải: bookcart://order/O7 chỉ điều hướng khi O7 trong tập đơn giả lập được phép. O8 bị cấm, query/fragment/path mã hóa/đoạn thừa bị từ chối. Scheme khác không kích hoạt route.
4. Bài tập: Thêm O8 vào tập được phép và assert điều hướng; vẫn từ chối URL sai dù có quyền. Thêm assertion hoặc test mới, chạy lại và ghi lý do.
5. Xác minh thiết bị (chưa chạy tại đây): Trên build test đã đăng ký link, mở link fixture hợp lệ, sai và không có quyền; kiểm tra khi đăng xuất theo yêu cầu và không hiện dữ liệu bảo vệ trước xác thực.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp chính xác; assertion lỗi là bằng chứng cần điều tra, không phải lý do làm yếu kết quả mong đợi. Ghi riêng đầu ra mô hình và quan sát thiết bị. Không dùng tài khoản sản xuất hoặc dữ liệu riêng tư.
