# Stable accessibility locator contract / Hợp đồng locator accessibility ổn định

Canonical lesson 726. MIT. Requires Node.js 22+ on a computer; no dependencies, network or native device required. Synthetic model only; no actual Android/iOS or Appium execution. / Bài học chuẩn 726. MIT. Cần Node.js 22+ trên máy tính; không cần phụ thuộc, mạng hay thiết bị native. Chỉ mô hình giả lập; chưa chạy Android/iOS hoặc Appium thật.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** Given a synthetic native element tree, match the exact accessibility identifier by ID, not displayed localized text. Exactly one visible and enabled match is required; duplicates fail even if one is hidden.

1. Open this folder on a computer. Inspect the complete oracle in model.mjs and predict each fixture in model.test.mjs.
2. Run the following command; expected four passing checks, zero failures.

```sh
node --test model.test.mjs
```

3. Compare your output with the worked solution: ID checkout succeeds for text Thanh toán or Checkout. Missing ID, duplicate ID and disabled control are distinct.
4. Exercise: Translate the visible label to a third language and show unchanged results; add a duplicate ID to force diagnosis. Add a test and run again.
5. Device follow-up (not executed): Use Appium Inspector against an authorized build to inspect real accessibility IDs; assert unique displayed control and behavior on both locales.

**Troubleshooting:** Confirm Node 22+, current directory and file names. Investigate assertion failures against the contract. Keep synthetic and native evidence separate; never use real customer data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Với cây phần tử native giả lập, tìm đúng accessibility identifier theo ID, không theo text bản địa hóa. Cần đúng một phần tử hiển thị và bật; trùng lỗi kể cả một phần tử ẩn.

1. Mở thư mục trên máy tính. Đọc oracle đầy đủ trong model.mjs và dự đoán kết quả fixture trong model.test.mjs.
2. Chạy lệnh sau; mong đợi bốn test đạt, không lỗi.

```sh
node --test model.test.mjs
```

3. So sánh với lời giải: ID checkout đạt với text Thanh toán hoặc Checkout. Thiếu ID, trùng ID và điều khiển tắt là khác nhau.
4. Bài tập: Dịch nhãn sang ngôn ngữ thứ ba và chứng minh kết quả không đổi; thêm ID trùng để bắt lỗi. Thêm test và chạy lại.
5. Xác minh thiết bị (chưa chạy): Dùng Appium Inspector trên build được duyệt xem accessibility ID thật; assert điều khiển hiển thị duy nhất và hành vi ở hai ngôn ngữ.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp. Điều tra lỗi assertion theo hợp đồng. Tách bằng chứng giả lập khỏi native; không dùng dữ liệu khách hàng thật.
