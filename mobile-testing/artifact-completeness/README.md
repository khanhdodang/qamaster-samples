# Mobile result and artifact completeness / Độ đầy đủ kết quả và artifact di động

Canonical lesson 758. MIT. Requires Node.js 22+ on a computer; no dependencies, network or native device required. Synthetic model only; no actual Android/iOS or Appium execution. / Bài học chuẩn 758. MIT. Cần Node.js 22+ trên máy tính; không cần phụ thuộc, mạng hay thiết bị native. Chỉ mô hình giả lập; chưa chạy Android/iOS hoặc Appium thật.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** Each failed test needs a report, driver log and screenshot with matching run ID and device alias. Passed tests need a report only. Reject unsafe file paths and require explicit redaction metadata.

1. Open this folder on a computer. Inspect the complete oracle in model.mjs and predict each fixture in model.test.mjs.
2. Run the following command; expected four passing checks, zero failures.

```sh
node --test model.test.mjs
```

3. Compare your output with the worked solution: A failed row with all three redacted matched artifacts passes; foreign run, unsafe paths and unredacted entries leave gaps.
4. Exercise: Change screenshot device alias and verify only screenshot is missing. Add a test and run again.
5. Device follow-up (not executed): Run a deliberately failing authorized sandbox scenario, capture actual report/log/screenshot, redact content and confirm association with the attempt.

**Troubleshooting:** Confirm Node 22+, current directory and file names. Investigate assertion failures against the contract. Keep synthetic and native evidence separate; never use real customer data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Mỗi test lỗi cần report, log driver và ảnh chụp cùng run ID và alias thiết bị. Test đạt chỉ cần report. Từ chối đường dẫn tệp không an toàn và yêu cầu metadata đã che dữ liệu.

1. Mở thư mục trên máy tính. Đọc oracle đầy đủ trong model.mjs và dự đoán kết quả fixture trong model.test.mjs.
2. Chạy lệnh sau; mong đợi bốn test đạt, không lỗi.

```sh
node --test model.test.mjs
```

3. So sánh với lời giải: Dòng lỗi có đủ ba artifact đã che và khớp đạt; run khác, đường dẫn không an toàn và mục chưa che tạo khoảng trống.
4. Bài tập: Đổi alias thiết bị của screenshot và xác minh chỉ thiếu screenshot. Thêm test và chạy lại.
5. Xác minh thiết bị (chưa chạy): Chạy kịch bản sandbox được phép cố ý lỗi, thu report/log/ảnh thật, che dữ liệu và xác nhận liên kết với lần chạy.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp. Điều tra lỗi assertion theo hợp đồng. Tách bằng chứng giả lập khỏi native; không dùng dữ liệu khách hàng thật.
