# Parallel mobile driver port plan / Kế hoạch port driver di động song song

Canonical lesson 744. MIT. Requires Node.js 22+ on a computer; no dependencies, network or native device required. Synthetic model only; no actual Android/iOS or Appium execution. / Bài học chuẩn 744. MIT. Cần Node.js 22+ trên máy tính; không cần phụ thuộc, mạng hay thiết bị native. Chỉ mô hình giả lập; chưa chạy Android/iOS hoặc Appium thật.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** Validate same-host workers. Each must have unique device ID and unique service ports in range 1024–65535. Android uses systemPort, iOS wdaLocalPort; optional mjpegPort shares the host namespace.

1. Open this folder on a computer. Inspect the complete oracle in model.mjs and predict each fixture in model.test.mjs.
2. Run the following command; expected four passing checks, zero failures.

```sh
node --test model.test.mjs
```

3. Compare your output with the worked solution: Distinct device IDs and ports pass; second worker sharing a port or device fails; port 0 invalid. This does not probe actual port availability.
4. Exercise: Give an iOS worker the same port as an Android worker and demonstrate the collision. Add a test and run again.
5. Device follow-up (not executed): Reserve nonconflicting ports under your approved local runner, check actual availability and compare driver logs for two simultaneous sessions.

**Troubleshooting:** Confirm Node 22+, current directory and file names. Investigate assertion failures against the contract. Keep synthetic and native evidence separate; never use real customer data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Xác minh worker cùng host. Mỗi worker cần ID thiết bị riêng và port dịch vụ riêng trong khoảng 1024–65535. Android dùng systemPort, iOS wdaLocalPort; mjpegPort tùy chọn cùng namespace host.

1. Mở thư mục trên máy tính. Đọc oracle đầy đủ trong model.mjs và dự đoán kết quả fixture trong model.test.mjs.
2. Chạy lệnh sau; mong đợi bốn test đạt, không lỗi.

```sh
node --test model.test.mjs
```

3. So sánh với lời giải: ID thiết bị và port riêng đạt; worker thứ hai dùng trùng port hoặc thiết bị lỗi; port 0 không hợp lệ. Không dò port thực.
4. Bài tập: Cho worker iOS port trùng worker Android và chứng minh xung đột. Thêm test và chạy lại.
5. Xác minh thiết bị (chưa chạy): Giữ port không xung đột trên runner cục bộ được duyệt, kiểm tra thực sự khả dụng và so log driver hai session đồng thời.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp. Điều tra lỗi assertion theo hợp đồng. Tách bằng chứng giả lập khỏi native; không dùng dữ liệu khách hàng thật.
