# Explicit wait and timeout budget / Chờ tường minh và ngân sách timeout

Canonical lesson 732. MIT. Requires Node.js 22+ on a computer; no dependencies, network or native device required. Synthetic model only; no actual Android/iOS or Appium execution. / Bài học chuẩn 732. MIT. Cần Node.js 22+ trên máy tính; không cần phụ thuộc, mạng hay thiết bị native. Chỉ mô hình giả lập; chưa chạy Android/iOS hoặc Appium thật.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** Use simulated polling observations: ready requires displayed and enabled at the same observation within 2,000 ms inclusive. Ignore later observations; reject negative or out-of-order timestamps. No real sleep.

1. Open this folder on a computer. Inspect the complete oracle in model.mjs and predict each fixture in model.test.mjs.
2. Run the following command; expected four passing checks, zero failures.

```sh
node --test model.test.mjs
```

3. Compare your output with the worked solution: Ready at 2000 passes; at 2001 times out; displayed but disabled stays waiting; unordered timestamps invalid.
4. Exercise: Add an enabled-but-hidden observation before the deadline; check it does not end the wait. Add a test and run again.
5. Device follow-up (not executed): Use driver explicit wait for the real condition and record observed latency; avoid arbitrary sleeps and stop promptly on timeout.

**Troubleshooting:** Confirm Node 22+, current directory and file names. Investigate assertion failures against the contract. Keep synthetic and native evidence separate; never use real customer data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Dùng quan sát polling giả lập: ready cần hiển thị và bật cùng lần quan sát trong 2.000 ms tính cả biên. Bỏ quan sát muộn; từ chối thời gian âm hoặc sai thứ tự. Không sleep thật.

1. Mở thư mục trên máy tính. Đọc oracle đầy đủ trong model.mjs và dự đoán kết quả fixture trong model.test.mjs.
2. Chạy lệnh sau; mong đợi bốn test đạt, không lỗi.

```sh
node --test model.test.mjs
```

3. So sánh với lời giải: Ready lúc 2000 đạt; 2001 timeout; hiển thị nhưng tắt vẫn chờ; timestamp sai thứ tự không hợp lệ.
4. Bài tập: Thêm quan sát bật nhưng ẩn trước deadline; kiểm tra không kết thúc chờ. Thêm test và chạy lại.
5. Xác minh thiết bị (chưa chạy): Dùng explicit wait driver cho điều kiện thật và ghi độ trễ quan sát; tránh sleep tùy tiện và dừng đúng timeout.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp. Điều tra lỗi assertion theo hợp đồng. Tách bằng chứng giả lập khỏi native; không dùng dữ liệu khách hàng thật.
