# Mobile network fault recovery policy / Chính sách khôi phục lỗi mạng di động

Canonical lesson 747. MIT. Requires Node.js 22+ on a computer; no dependencies, network or native device required. Synthetic model only; no actual Android/iOS or Appium execution. / Bài học chuẩn 747. MIT. Cần Node.js 22+ trên máy tính; không cần phụ thuộc, mạng hay thiết bị native. Chỉ mô hình giả lập; chưa chạy Android/iOS hoặc Appium thật.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** Model a sandbox checkout retry policy: keep the same idempotency reference after offline/timeout; never retry validation errors; success stops; at most three attempts.

1. Open this folder on a computer. Inspect the complete oracle in model.mjs and predict each fixture in model.test.mjs.
2. Run the following command; expected four passing checks, zero failures.

```sh
node --test model.test.mjs
```

3. Compare your output with the worked solution: Offline then success uses two calls with same reference; validation stops immediately; three transient failures stop exhausted.
4. Exercise: Append success after three timeouts; show it is not consumed by the capped policy. Add a test and run again.
5. Device follow-up (not executed): Use a sandbox fault proxy or emulator network controls with approved endpoints; restore connectivity and assert exactly one synthetic order after retry.

**Troubleshooting:** Confirm Node 22+, current directory and file names. Investigate assertion failures against the contract. Keep synthetic and native evidence separate; never use real customer data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Mô phỏng chính sách retry thanh toán sandbox: giữ cùng idempotency reference sau offline/timeout; không thử lại lỗi validation; thành công dừng; tối đa ba lần.

1. Mở thư mục trên máy tính. Đọc oracle đầy đủ trong model.mjs và dự đoán kết quả fixture trong model.test.mjs.
2. Chạy lệnh sau; mong đợi bốn test đạt, không lỗi.

```sh
node --test model.test.mjs
```

3. So sánh với lời giải: Offline rồi thành công dùng hai lần cùng reference; validation dừng ngay; ba lỗi tạm thời dừng exhausted.
4. Bài tập: Thêm success sau ba timeout; chứng minh chính sách giới hạn không dùng lần đó. Thêm test và chạy lại.
5. Xác minh thiết bị (chưa chạy): Dùng proxy lỗi sandbox hoặc điều khiển mạng emulator với endpoint được phép; phục hồi kết nối và assert đúng một đơn giả lập sau retry.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp. Điều tra lỗi assertion theo hợp đồng. Tách bằng chứng giả lập khỏi native; không dùng dữ liệu khách hàng thật.
