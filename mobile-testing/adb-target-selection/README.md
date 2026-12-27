# ADB target selection and command plan / Chọn thiết bị ADB và lập lệnh

Canonical lesson 700. MIT. Requires Node.js 22+ on a computer; no dependencies, network or native device required. Synthetic model only; no actual Android/iOS or Appium execution. / Bài học chuẩn 700. MIT. Cần Node.js 22+ trên máy tính; không cần phụ thuộc, mạng hay thiết bị native. Chỉ mô hình giả lập; chưa chạy Android/iOS hoặc Appium thật.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** Parse simulated adb devices output. Require the explicitly requested serial to appear exactly once in device state; generate a read-only argv plan for BookCart package metadata, never execute it.

1. Open this folder on a computer. Inspect the complete oracle in model.mjs and predict each fixture in model.test.mjs.
2. Run the following command; expected four passing checks, zero failures.

```sh
node --test model.test.mjs
```

3. Compare your output with the worked solution: An online chosen emulator produces adb -s emulator-5554 shell dumpsys package com.example.bookcart; offline, unauthorized and ambiguous targets are blocked.
4. Exercise: Add a second online emulator and verify the explicit serial still selects only one target. Add a test and run again.
5. Device follow-up (not executed): On an authorized emulator, run adb devices, confirm the exact serial and inspect package metadata without clearing data or touching personal devices.

**Troubleshooting:** Confirm Node 22+, current directory and file names. Investigate assertion failures against the contract. Keep synthetic and native evidence separate; never use real customer data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Phân tích đầu ra adb devices giả lập. Serial yêu cầu phải xuất hiện đúng một lần ở trạng thái device; tạo argv chỉ đọc metadata gói BookCart, không chạy lệnh.

1. Mở thư mục trên máy tính. Đọc oracle đầy đủ trong model.mjs và dự đoán kết quả fixture trong model.test.mjs.
2. Chạy lệnh sau; mong đợi bốn test đạt, không lỗi.

```sh
node --test model.test.mjs
```

3. So sánh với lời giải: Emulator online được chọn tạo adb -s emulator-5554 shell dumpsys package com.example.bookcart; mục offline, unauthorized và mơ hồ bị chặn.
4. Bài tập: Thêm emulator online thứ hai và xác minh serial rõ ràng vẫn chỉ chọn một thiết bị. Thêm test và chạy lại.
5. Xác minh thiết bị (chưa chạy): Trên emulator được duyệt, chạy adb devices, xác nhận serial chính xác và xem metadata gói không xóa dữ liệu hay tác động thiết bị cá nhân.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp. Điều tra lỗi assertion theo hợp đồng. Tách bằng chứng giả lập khỏi native; không dùng dữ liệu khách hàng thật.
