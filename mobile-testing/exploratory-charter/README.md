# Time-boxed mobile exploratory charter / Charter khám phá di động giới hạn thời gian

Canonical lesson 706. MIT. Requires Node.js 22+ on a computer; no dependencies, network or native device required. Synthetic model only; no actual Android/iOS or Appium execution. / Bài học chuẩn 706. MIT. Cần Node.js 22+ trên máy tính; không cần phụ thuộc, mạng hay thiết bị native. Chỉ mô hình giả lập; chưa chạy Android/iOS hoặc Appium thật.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** A 30-minute sandbox exploration requires a goal, at least one risk, a device profile, observation notes and an explicit wrap-up; time spent cannot exceed the budget. A blocked run is not a pass.

1. Open this folder on a computer. Inspect the complete oracle in model.mjs and predict each fixture in model.test.mjs.
2. Run the following command; expected four passing checks, zero failures.

```sh
node --test model.test.mjs
```

3. Compare your output with the worked solution: An interrupted charter can be completed as blocked with evidence. Missing observations or 31 minutes is invalid even if all tests looked good.
4. Exercise: Create a charter for switching networks during checkout, and classify the outcome blocked when no sandbox network is available. Add a test and run again.
5. Device follow-up (not executed): Run a time-box on a seeded sandbox, keep notes for each observed behavior and schedule follow-up for unexplored risks.

**Troubleshooting:** Confirm Node 22+, current directory and file names. Investigate assertion failures against the contract. Keep synthetic and native evidence separate; never use real customer data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Phiên khám phá sandbox 30 phút cần mục tiêu, ít nhất một rủi ro, cấu hình thiết bị, ghi chép quan sát và kết luận rõ; thời gian không vượt ngân sách. Bị chặn không phải đạt.

1. Mở thư mục trên máy tính. Đọc oracle đầy đủ trong model.mjs và dự đoán kết quả fixture trong model.test.mjs.
2. Chạy lệnh sau; mong đợi bốn test đạt, không lỗi.

```sh
node --test model.test.mjs
```

3. So sánh với lời giải: Charter gián đoạn có thể kết thúc bị chặn với bằng chứng. Thiếu quan sát hoặc 31 phút không hợp lệ dù test có vẻ tốt.
4. Bài tập: Tạo charter đổi mạng lúc thanh toán và phân loại bị chặn khi không có mạng sandbox. Thêm test và chạy lại.
5. Xác minh thiết bị (chưa chạy): Chạy phiên giới hạn thời gian trên sandbox có dữ liệu seed, ghi từng quan sát và lên kế hoạch tiếp cho rủi ro chưa khám phá.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp. Điều tra lỗi assertion theo hợp đồng. Tách bằng chứng giả lập khỏi native; không dùng dữ liệu khách hàng thật.
