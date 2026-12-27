# Session lifecycle and cleanup / Vòng đời session và dọn dẹp

Canonical lesson 725. MIT. Requires Node.js 22+ on a computer; no dependencies, network or native device required. Synthetic model only; no actual Android/iOS or Appium execution. / Bài học chuẩn 725. MIT. Cần Node.js 22+ trên máy tính; không cần phụ thuộc, mạng hay thiết bị native. Chỉ mô hình giả lập; chưa chạy Android/iOS hoặc Appium thật.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** Create a session using an injected mock driver, attempt one test, and always close exactly once after successful creation even on assertion failure. Never close an absent session; report close failure separately.

1. Open this folder on a computer. Inspect the complete oracle in model.mjs and predict each fixture in model.test.mjs.
2. Run the following command; expected four passing checks, zero failures.

```sh
node --test model.test.mjs
```

3. Compare your output with the worked solution: Success and assertion failure both attempt cleanup. Creation failure skips cleanup. Close failure preserves the test outcome and flags cleanup.
4. Exercise: Set both test and close to fail; assert the test failure remains visible together with cleanup failure. Add a test and run again.
5. Device follow-up (not executed): Use a disposable authorized device session and runner after-hooks or finally logic; verify the session is removed after a deliberately failing sandbox test.

**Troubleshooting:** Confirm Node 22+, current directory and file names. Investigate assertion failures against the contract. Keep synthetic and native evidence separate; never use real customer data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Tạo session với driver mock, thử một test, luôn đóng đúng một lần sau khi tạo thành công kể cả assertion lỗi. Không đóng session không tồn tại; báo lỗi đóng riêng.

1. Mở thư mục trên máy tính. Đọc oracle đầy đủ trong model.mjs và dự đoán kết quả fixture trong model.test.mjs.
2. Chạy lệnh sau; mong đợi bốn test đạt, không lỗi.

```sh
node --test model.test.mjs
```

3. So sánh với lời giải: Thành công và assertion lỗi đều thử dọn dẹp. Tạo lỗi bỏ qua dọn. Đóng lỗi giữ kết quả test và đánh dấu cleanup.
4. Bài tập: Đặt test và close cùng lỗi; assert lỗi test vẫn hiện cùng lỗi dọn dẹp. Thêm test và chạy lại.
5. Xác minh thiết bị (chưa chạy): Dùng session thiết bị test dùng một lần và after-hook hoặc finally; xác minh session bị xóa sau test sandbox cố ý lỗi.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp. Điều tra lỗi assertion theo hợp đồng. Tách bằng chứng giả lập khỏi native; không dùng dữ liệu khách hàng thật.
