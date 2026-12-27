# Permission denial and recovery / Từ chối quyền và khôi phục

Canonical lesson 404. Original synthetic BookCart exercise (MIT). Requires Node.js 22+; no installation dependencies, device, cloud account or network required. This model is NOT an Android/iOS automation run. / Bài tập BookCart giả lập nguyên bản (MIT). Cần Node.js 22+; không cần cài phụ thuộc, thiết bị, tài khoản đám mây hay mạng. Mô hình KHÔNG phải lần chạy tự động hóa Android/iOS.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** A fictional profile photo feature requests camera only when the user taps Add Photo. The granted, denied and blocked states are supplied by the platform adapter; inspect the correct next action.

1. Open this folder on a computer. Read `model.mjs` (the worked oracle) and the fixture inputs in `model.test.mjs`.
2. Predict the outcome for each named test, then run `node --test model.test.mjs`. Expected: 4 passing tests, 0 failures.
3. Compare your predictions with the worked solution: Not requested prompts once when explicitly needed; denied offers rationale and retry; blocked directs to settings; granted opens camera; neither startup nor an unrelated feature requests camera.
4. Exercise: Change a previously granted permission to blocked and assert Settings rather than Open Camera. A UI cache must not override current OS permission. Add a new assertion or test, rerun, and record your reasoning.
5. Device follow-up (not executed here): On authorized Android/iOS test app, launch with permissions unset, request from the photo feature, deny, revisit, change in system settings, and verify recovery. OS prompt rules vary; record actual platform status.

**Troubleshooting:** Confirm Node 22+, the current directory and exact file names; failed assertions are evidence to investigate, not a reason to weaken expected results. Label model output separately from device observations. Never use production accounts or private data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Tính năng ảnh hồ sơ giả định chỉ xin quyền camera khi người dùng chạm Thêm ảnh. Adapter nền tảng cung cấp trạng thái granted, denied và blocked; xác định thao tác tiếp theo.

1. Mở thư mục này trên máy tính. Đọc `model.mjs` (oracle kiểm thử có lời giải) và dữ liệu fixture trong `model.test.mjs`.
2. Dự đoán kết quả từng test, sau đó chạy `node --test model.test.mjs`. Mong đợi: 4 test đạt, 0 lỗi.
3. So với lời giải: Chưa xin thì chỉ mở prompt khi cần rõ ràng; denied giải thích và cho thử lại; blocked dẫn đến cài đặt; granted mở camera; startup và tính năng khác không xin camera.
4. Bài tập: Đổi quyền granted thành blocked và assert mở Settings thay vì camera. Cache UI không được ghi đè quyền OS hiện tại. Thêm assertion hoặc test mới, chạy lại và ghi lý do.
5. Xác minh thiết bị (chưa chạy tại đây): Trên app Android/iOS được phép, mở khi chưa cấp quyền, xin từ tính năng ảnh, từ chối, quay lại, đổi trong cài đặt hệ thống và kiểm tra khôi phục. Quy tắc prompt tùy OS; ghi trạng thái thật.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp chính xác; assertion lỗi là bằng chứng cần điều tra, không phải lý do làm yếu kết quả mong đợi. Ghi riêng đầu ra mô hình và quan sát thiết bị. Không dùng tài khoản sản xuất hoặc dữ liệu riêng tư.
