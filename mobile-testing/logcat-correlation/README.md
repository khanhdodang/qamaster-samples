# Correlating filtered Logcat evidence / Tương quan bằng chứng Logcat đã lọc

Canonical lesson 701. MIT. Requires Node.js 22+ on a computer; no dependencies, network or native device required. Synthetic model only; no actual Android/iOS or Appium execution. / Bài học chuẩn 701. MIT. Cần Node.js 22+ trên máy tính; không cần phụ thuộc, mạng hay thiết bị native. Chỉ mô hình giả lập; chưa chạy Android/iOS hoặc Appium thật.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** Use synthetic structured Logcat rows. Keep only BookCart PID and ERROR/WARN, retain timestamp/tag/code, and exclude raw messages to avoid personal data.

1. Open this folder on a computer. Inspect the complete oracle in model.mjs and predict each fixture in model.test.mjs.
2. Run the following command; expected four passing checks, zero failures.

```sh
node --test model.test.mjs
```

3. Compare your output with the worked solution: An ERROR from another PID and INFO from the chosen PID are excluded. Invalid codes are replaced with UNKNOWN; messages never appear.
4. Exercise: Insert a warning with code SYNC_RETRY and verify only its safe fields remain. Add a test and run again.
5. Device follow-up (not executed): Capture only the app process logs on an authorized test build and redact input values and account identifiers before reporting.

**Troubleshooting:** Confirm Node 22+, current directory and file names. Investigate assertion failures against the contract. Keep synthetic and native evidence separate; never use real customer data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Dùng dòng Logcat cấu trúc giả lập. Chỉ giữ PID BookCart và ERROR/WARN, giữ timestamp/tag/code và bỏ message thô tránh dữ liệu cá nhân.

1. Mở thư mục trên máy tính. Đọc oracle đầy đủ trong model.mjs và dự đoán kết quả fixture trong model.test.mjs.
2. Chạy lệnh sau; mong đợi bốn test đạt, không lỗi.

```sh
node --test model.test.mjs
```

3. So sánh với lời giải: ERROR từ PID khác và INFO từ PID đã chọn bị bỏ. Code sai đổi thành UNKNOWN; không bao giờ xuất message.
4. Bài tập: Chèn warning với code SYNC_RETRY và xác minh chỉ còn các trường an toàn. Thêm test và chạy lại.
5. Xác minh thiết bị (chưa chạy): Chỉ thu log tiến trình app trên build test được duyệt, che giá trị đầu vào và định danh tài khoản trước khi báo cáo.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp. Điều tra lỗi assertion theo hợp đồng. Tách bằng chứng giả lập khỏi native; không dùng dữ liệu khách hàng thật.
