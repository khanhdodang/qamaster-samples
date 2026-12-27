# Risk-ranked mobile test selection / Chọn ca kiểm thử di động theo rủi ro

Canonical lesson 684. MIT. Requires Node.js 22+ on a computer; no dependencies, network or native device required. Synthetic model only; no actual Android/iOS or Appium execution. / Bài học chuẩn 684. MIT. Cần Node.js 22+ trên máy tính; không cần phụ thuộc, mạng hay thiết bị native. Chỉ mô hình giả lập; chưa chạy Android/iOS hoặc Appium thật.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** Rank demo risks by impact × likelihood (both 1–5). Select all scores at least 12, plus mandatory checkout even at a low score. Invalid scores are errors.

1. Open this folder on a computer. Inspect the complete oracle in model.mjs and predict each fixture in model.test.mjs.
2. Run the following command; expected four passing checks, zero failures.

```sh
node --test model.test.mjs
```

3. Compare your output with the worked solution: Payment 2×2 is selected by policy; sync 4×3 is selected by score; search 2×3 is deferred. Equal risks are sorted by ID.
4. Exercise: Raise search likelihood to 5 and impact to 3; confirm its selection and order. Add a test and run again.
5. Device follow-up (not executed): Agree actual impact and likelihood with product and engineering, then run the selected flows and record coverage gaps.

**Troubleshooting:** Confirm Node 22+, current directory and file names. Investigate assertion failures against the contract. Keep synthetic and native evidence separate; never use real customer data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Xếp rủi ro demo bằng tác động × xác suất (cả hai 1–5). Chọn mọi điểm từ 12, thêm thanh toán bắt buộc dù điểm thấp. Điểm sai là lỗi.

1. Mở thư mục trên máy tính. Đọc oracle đầy đủ trong model.mjs và dự đoán kết quả fixture trong model.test.mjs.
2. Chạy lệnh sau; mong đợi bốn test đạt, không lỗi.

```sh
node --test model.test.mjs
```

3. So sánh với lời giải: Thanh toán 2×2 chọn theo chính sách; đồng bộ 4×3 chọn theo điểm; tìm kiếm 2×3 hoãn. Rủi ro bằng nhau sắp theo ID.
4. Bài tập: Tăng xác suất tìm kiếm lên 5, tác động lên 3; xác nhận được chọn và đúng thứ tự. Thêm test và chạy lại.
5. Xác minh thiết bị (chưa chạy): Thống nhất tác động và xác suất thực với product và engineering, chạy các luồng đã chọn và ghi khoảng trống bao phủ.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp. Điều tra lỗi assertion theo hợp đồng. Tách bằng chứng giả lập khỏi native; không dùng dữ liệu khách hàng thật.
