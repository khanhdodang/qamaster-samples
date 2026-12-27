# OS and device compatibility gaps / Khoảng trống tương thích OS và thiết bị

Canonical lesson 696. MIT. Requires Node.js 22+ on a computer; no dependencies, network or native device required. Synthetic model only; no actual Android/iOS or Appium execution. / Bài học chuẩn 696. MIT. Cần Node.js 22+ trên máy tính; không cần phụ thuộc, mạng hay thiết bị native. Chỉ mô hình giả lập; chưa chạy Android/iOS hoặc Appium thật.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** The demo release requires Android phone min API 26, Android tablet API 35, iOS phone major 16 and iPad major 18. Only exact passing evidence for the candidate build counts.

1. Open this folder on a computer. Inspect the complete oracle in model.mjs and predict each fixture in model.test.mjs.
2. Run the following command; expected four passing checks, zero failures.

```sh
node --test model.test.mjs
```

3. Compare your output with the worked solution: A previous build or failed required cell leaves a gap; extra evidence cannot substitute for a required cell.
4. Exercise: Add fresh passing iPad evidence to close only that missing cell. Add a test and run again.
5. Device follow-up (not executed): Set the actual supported OS matrix from product policy, run on approved emulators and physical devices separately, and record build identity.

**Troubleshooting:** Confirm Node 22+, current directory and file names. Investigate assertion failures against the contract. Keep synthetic and native evidence separate; never use real customer data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Bản phát hành demo yêu cầu điện thoại Android API 26, tablet Android API 35, điện thoại iOS 16 và iPad 18. Chỉ bằng chứng đạt đúng build ứng viên được tính.

1. Mở thư mục trên máy tính. Đọc oracle đầy đủ trong model.mjs và dự đoán kết quả fixture trong model.test.mjs.
2. Chạy lệnh sau; mong đợi bốn test đạt, không lỗi.

```sh
node --test model.test.mjs
```

3. So sánh với lời giải: Build trước hoặc ô bắt buộc lỗi tạo khoảng trống; bằng chứng bổ sung không thay thế ô bắt buộc.
4. Bài tập: Thêm bằng chứng iPad đạt trên build hiện tại để chỉ đóng ô thiếu đó. Thêm test và chạy lại.
5. Xác minh thiết bị (chưa chạy): Đặt ma trận OS hỗ trợ theo chính sách sản phẩm, chạy emulator và thiết bị vật lý được duyệt riêng, ghi nhận build.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp. Điều tra lỗi assertion theo hợp đồng. Tách bằng chứng giả lập khỏi native; không dùng dữ liệu khách hàng thật.
