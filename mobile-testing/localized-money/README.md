# Localization and money formatting / Bản địa hóa và định dạng tiền

Canonical lesson 695. Original synthetic BookCart exercise (MIT). Requires Node.js 22+; no installation dependencies, device, cloud account or network required. This model is NOT an Android/iOS automation run. / Bài tập BookCart giả lập nguyên bản (MIT). Cần Node.js 22+; không cần cài phụ thuộc, thiết bị, tài khoản đám mây hay mạng. Mô hình KHÔNG phải lần chạy tự động hóa Android/iOS.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** BookCart test fixture stores money in minor units and currency; locale affects display only. Compare USD cents and zero-decimal VND without parsing formatted UI text back into payment values.

1. Open this folder on a computer. Read `model.mjs` (the worked oracle) and the fixture inputs in `model.test.mjs`.
2. Predict the outcome for each named test, then run `node --test model.test.mjs`. Expected: 4 passing tests, 0 failures.
3. Compare your predictions with the worked solution: 1250 USD cents means 12.50 USD in EN or VI; 1250 VND means 1,250 VND, not 12.50. Currency and amount remain unchanged when formatting; reject unknown locale/currency and fractional minor units.
4. Exercise: Format 1 USD cent and 1 VND; inspect decimal parts using Intl.NumberFormat.formatToParts. Do not hardcode grouping whitespace or Unicode currency glyph. Add a new assertion or test, rerun, and record your reasoning.
5. Device follow-up (not executed here): Switch EN/VI on authorized app, compare cart total and data record, use enlarged text, and check translated labels remain accessible. Locale rules depend on actual runtime.

**Troubleshooting:** Confirm Node 22+, the current directory and exact file names; failed assertions are evidence to investigate, not a reason to weaken expected results. Label model output separately from device observations. Never use production accounts or private data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Fixture BookCart lưu tiền theo đơn vị nhỏ nhất và loại tiền; locale chỉ ảnh hưởng hiển thị. So sánh cent USD và VND không có phần thập phân, không parse text UI thành giá trị thanh toán.

1. Mở thư mục này trên máy tính. Đọc `model.mjs` (oracle kiểm thử có lời giải) và dữ liệu fixture trong `model.test.mjs`.
2. Dự đoán kết quả từng test, sau đó chạy `node --test model.test.mjs`. Mong đợi: 4 test đạt, 0 lỗi.
3. So với lời giải: 1250 cent USD là 12,50 USD trong EN hoặc VI; 1250 VND là 1.250 VND, không phải 12,50. Loại tiền và số tiền không đổi khi định dạng; từ chối locale/currency lạ và đơn vị nhỏ dạng lẻ.
4. Bài tập: Định dạng 1 cent USD và 1 VND; xem phần thập phân bằng Intl.NumberFormat.formatToParts. Không hardcode khoảng trắng nhóm số hoặc ký hiệu tiền Unicode. Thêm assertion hoặc test mới, chạy lại và ghi lý do.
5. Xác minh thiết bị (chưa chạy tại đây): Đổi EN/VI trên app được phép, so tổng giỏ và bản ghi, dùng chữ lớn và kiểm tra nhãn dịch vẫn truy cập được. Quy tắc locale phụ thuộc runtime.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp chính xác; assertion lỗi là bằng chứng cần điều tra, không phải lý do làm yếu kết quả mong đợi. Ghi riêng đầu ra mô hình và quan sát thiết bị. Không dùng tài khoản sản xuất hoặc dữ liệu riêng tư.
