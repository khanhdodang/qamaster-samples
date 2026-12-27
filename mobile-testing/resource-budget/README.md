# Mobile resource budget / Ngân sách tài nguyên di động

Canonical lesson 408. MIT. Requires Node.js 22+ on a computer; no dependencies, network or native device required. Synthetic model only; no actual Android/iOS or Appium execution. / Bài học chuẩn 408. MIT. Cần Node.js 22+ trên máy tính; không cần phụ thuộc, mạng hay thiết bị native. Chỉ mô hình giả lập; chưa chạy Android/iOS hoặc Appium thật.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** BookCart demo budgets: median frame time at most 16 ms, peak memory at most 180 MB, and end-start memory growth at most 20 MB. Use at least three ordered measurements.

1. Open this folder on a computer. Inspect the complete oracle in model.mjs and predict each fixture in model.test.mjs.
2. Run the following command; expected four passing checks, zero failures.

```sh
node --test model.test.mjs
```

3. Compare your output with the worked solution: Frames [12,16,30] and memory [150,160,170] pass; growth 21 fails even below the peak ceiling. A single sample is insufficient.
4. Exercise: Change the middle frame from 16 to 17 and verify only the frame budget fails. Add a test and run again.
5. Device follow-up (not executed): Capture a fixed interaction on an authorized test build using Android Studio profiler or Instruments; repeat on the same device and record measurement conditions.

**Troubleshooting:** Confirm Node 22+, current directory and file names. Investigate assertion failures against the contract. Keep synthetic and native evidence separate; never use real customer data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Ngân sách BookCart demo: trung vị thời gian frame tối đa 16 ms, bộ nhớ đỉnh tối đa 180 MB, tăng bộ nhớ cuối-trừ-đầu tối đa 20 MB. Dùng ít nhất ba phép đo theo thứ tự.

1. Mở thư mục trên máy tính. Đọc oracle đầy đủ trong model.mjs và dự đoán kết quả fixture trong model.test.mjs.
2. Chạy lệnh sau; mong đợi bốn test đạt, không lỗi.

```sh
node --test model.test.mjs
```

3. So sánh với lời giải: Frame [12,16,30] và bộ nhớ [150,160,170] đạt; tăng 21 lỗi dù chưa vượt đỉnh. Một mẫu không đủ.
4. Bài tập: Đổi frame giữa từ 16 sang 17 và xác nhận chỉ ngân sách frame lỗi. Thêm test và chạy lại.
5. Xác minh thiết bị (chưa chạy): Đo một thao tác cố định trên build test bằng Android Studio profiler hoặc Instruments; lặp lại trên cùng thiết bị và ghi điều kiện đo.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp. Điều tra lỗi assertion theo hợp đồng. Tách bằng chứng giả lập khỏi native; không dùng dữ liệu khách hàng thật.
