# VoiceOver modal focus restoration / Khôi phục tiêu điểm modal VoiceOver

Canonical lesson 713. MIT. Requires Node.js 22+ on a computer; no dependencies, network or native device required. Synthetic model only; no actual Android/iOS or Appium execution. / Bài học chuẩn 713. MIT. Cần Node.js 22+ trên máy tính; không cần phụ thuộc, mạng hay thiết bị native. Chỉ mô hình giả lập; chưa chạy Android/iOS hoặc Appium thật.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** For the demo discount dialog, opening focuses Discount code; modal traversal must not reach background controls; closing restores focus to Apply discount.

1. Open this folder on a computer. Inspect the complete oracle in model.mjs and predict each fixture in model.test.mjs.
2. Run the following command; expected four passing checks, zero failures.

```sh
node --test model.test.mjs
```

3. Compare your output with the worked solution: Correct focus and confined traversal pass; background focus, wrong entry or wrong restoration are independent failures.
4. Exercise: Change closeFocus to Cart total while leaving the modal sequence correct; isolate restoration failure. Add a test and run again.
5. Device follow-up (not executed): Enable VoiceOver on an approved iOS simulator or device, open and dismiss the dialog, record focus announcements and rotor traversal on the actual UI.

**Troubleshooting:** Confirm Node 22+, current directory and file names. Investigate assertion failures against the contract. Keep synthetic and native evidence separate; never use real customer data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Với hộp thoại giảm giá demo, mở hướng tiêu điểm Discount code; duyệt modal không chạm điều khiển nền; đóng trả tiêu điểm Apply discount.

1. Mở thư mục trên máy tính. Đọc oracle đầy đủ trong model.mjs và dự đoán kết quả fixture trong model.test.mjs.
2. Chạy lệnh sau; mong đợi bốn test đạt, không lỗi.

```sh
node --test model.test.mjs
```

3. So sánh với lời giải: Đúng tiêu điểm và duyệt giới hạn đạt; tiêu điểm nền, vào sai hoặc khôi phục sai là lỗi độc lập.
4. Bài tập: Đổi closeFocus thành Cart total và giữ chuỗi modal đúng; cô lập lỗi khôi phục. Thêm test và chạy lại.
5. Xác minh thiết bị (chưa chạy): Bật VoiceOver trên simulator hoặc thiết bị iOS được duyệt, mở/đóng hộp thoại, ghi thông báo tiêu điểm và duyệt rotor trên UI thật.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp. Điều tra lỗi assertion theo hợp đồng. Tách bằng chứng giả lập khỏi native; không dùng dữ liệu khách hàng thật.
