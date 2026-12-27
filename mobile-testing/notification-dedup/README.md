# Notification inbox deduplication / Loại trùng hộp thông báo

Canonical lesson 693. Original synthetic BookCart exercise (MIT). Requires Node.js 22+; no installation dependencies, device, cloud account or network required. This model is NOT an Android/iOS automation run. / Bài tập BookCart giả lập nguyên bản (MIT). Cần Node.js 22+; không cần cài phụ thuộc, thiết bị, tài khoản đám mây hay mạng. Mô hình KHÔNG phải lần chạy tự động hóa Android/iOS.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** BookCart receives the same synthetic order-ready event twice, then a new event. The in-app inbox persists events independently of whether a push banner is allowed.

1. Open this folder on a computer. Read `model.mjs` (the worked oracle) and the fixture inputs in `model.test.mjs`.
2. Predict the outcome for each named test, then run `node --test model.test.mjs`. Expected: 4 passing tests, 0 failures.
3. Compare your predictions with the worked solution: Duplicate identical N1 adds no inbox row or banner. With notification permission false, N2 still appears in the demo inbox but does not display a system banner. Same ID with changed order conflicts.
4. Exercise: Repeat N1 after permission is granted; assert no replayed banner. Only a new event can request a banner in the demo. Add a new assertion or test, rerun, and record your reasoning.
5. Device follow-up (not executed here): With an authorized test notification source, deliver two same-ID synthetic events, deny/allow notification permission, inspect inbox and banner independently. Push transport and OS scheduling remain untested.

**Troubleshooting:** Confirm Node 22+, the current directory and exact file names; failed assertions are evidence to investigate, not a reason to weaken expected results. Label model output separately from device observations. Never use production accounts or private data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** BookCart nhận cùng một sự kiện đơn sẵn sàng hai lần, rồi sự kiện mới. Hộp thông báo trong app lưu sự kiện độc lập với quyền hiển thị banner push.

1. Mở thư mục này trên máy tính. Đọc `model.mjs` (oracle kiểm thử có lời giải) và dữ liệu fixture trong `model.test.mjs`.
2. Dự đoán kết quả từng test, sau đó chạy `node --test model.test.mjs`. Mong đợi: 4 test đạt, 0 lỗi.
3. So với lời giải: N1 trùng nội dung không thêm dòng inbox hay banner. Khi quyền thông báo false, N2 vẫn hiện trong inbox demo nhưng không hiện banner hệ thống. Cùng ID khác đơn gây xung đột.
4. Bài tập: Lặp N1 sau khi cấp quyền; assert không phát lại banner. Chỉ sự kiện mới có thể xin banner trong demo. Thêm assertion hoặc test mới, chạy lại và ghi lý do.
5. Xác minh thiết bị (chưa chạy tại đây): Với nguồn thông báo test được phép, gửi hai sự kiện giả lập cùng ID, từ chối/cấp quyền, kiểm tra inbox và banner riêng. Transport push và lịch OS chưa được kiểm thử.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp chính xác; assertion lỗi là bằng chứng cần điều tra, không phải lý do làm yếu kết quả mong đợi. Ghi riêng đầu ra mô hình và quan sát thiết bị. Không dùng tài khoản sản xuất hoặc dữ liệu riêng tư.
