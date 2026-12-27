# TalkBack focus-order evidence / Bằng chứng thứ tự tiêu điểm TalkBack

Canonical lesson 712. MIT. Requires Node.js 22+ on a computer; no dependencies, network or native device required. Synthetic model only; no actual Android/iOS or Appium execution. / Bài học chuẩn 712. MIT. Cần Node.js 22+ trên máy tính; không cần phụ thuộc, mạng hay thiết bị native. Chỉ mô hình giả lập; chưa chạy Android/iOS hoặc Appium thật.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** The illustrative checkout screen should announce Address, Delivery, Total, Place order in that order. Every required control is reachable once; decorative images are allowed only outside the observed focus sequence.

1. Open this folder on a computer. Inspect the complete oracle in model.mjs and predict each fixture in model.test.mjs.
2. Run the following command; expected four passing checks, zero failures.

```sh
node --test model.test.mjs
```

3. Compare your output with the worked solution: Correct order passes; swapped labels fail order; duplicates and missing items fail independently.
4. Exercise: Add a duplicate Total and check duplicate is reported even if all required controls are present. Add a test and run again.
5. Device follow-up (not executed): Enable TalkBack on an authorized Android test build, traverse by swipe, record spoken labels and focus after navigation; model is not an accessibility audit.

**Troubleshooting:** Confirm Node 22+, current directory and file names. Investigate assertion failures against the contract. Keep synthetic and native evidence separate; never use real customer data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Màn hình thanh toán minh họa phải đọc Address, Delivery, Total, Place order đúng thứ tự. Mỗi điều khiển bắt buộc truy cập được một lần; ảnh trang trí không thuộc chuỗi tiêu điểm.

1. Mở thư mục trên máy tính. Đọc oracle đầy đủ trong model.mjs và dự đoán kết quả fixture trong model.test.mjs.
2. Chạy lệnh sau; mong đợi bốn test đạt, không lỗi.

```sh
node --test model.test.mjs
```

3. So sánh với lời giải: Đúng thứ tự đạt; đổi vị trí nhãn lỗi thứ tự; trùng và thiếu mục lỗi riêng.
4. Bài tập: Thêm Total trùng và kiểm tra lỗi trùng dù đủ điều khiển bắt buộc. Thêm test và chạy lại.
5. Xác minh thiết bị (chưa chạy): Bật TalkBack trên build Android test được duyệt, vuốt qua các mục, ghi nhãn được đọc và tiêu điểm sau điều hướng; mô hình không phải audit truy cập.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp. Điều tra lỗi assertion theo hợp đồng. Tách bằng chứng giả lập khỏi native; không dùng dữ liệu khách hàng thật.
