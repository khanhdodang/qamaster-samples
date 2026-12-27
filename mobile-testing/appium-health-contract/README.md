# Appium server health response / Phản hồi sức khỏe máy chủ Appium

Canonical lesson 716. MIT. Requires Node.js 22+ on a computer; no dependencies, network or native device required. Synthetic model only; no actual Android/iOS or Appium execution. / Bài học chuẩn 716. MIT. Cần Node.js 22+ trên máy tính; không cần phụ thuộc, mạng hay thiết bị native. Chỉ mô hình giả lập; chưa chạy Android/iOS hoặc Appium thật.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** Classify supplied W3C status response fixtures: HTTP 200 and value.ready true means ready; false means not ready; an error response or missing boolean is distinct. This is no live request.

1. Open this folder on a computer. Inspect the complete oracle in model.mjs and predict each fixture in model.test.mjs.
2. Run the following command; expected four passing checks, zero failures.

```sh
node --test model.test.mjs
```

3. Compare your output with the worked solution: 200 with ready true is ready, 200 false is not-ready, 503 is http-error and a malformed payload is invalid-status.
4. Exercise: Try ready as the string "true"; prove it is not accepted as a boolean. Add a test and run again.
5. Device follow-up (not executed): Start the compatible Appium server in your local sandbox, query its configured status endpoint, and distinguish readiness from actual driver session creation.

**Troubleshooting:** Confirm Node 22+, current directory and file names. Investigate assertion failures against the contract. Keep synthetic and native evidence separate; never use real customer data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Phân loại fixture phản hồi status W3C: HTTP 200 và value.ready true là sẵn sàng; false là chưa sẵn sàng; lỗi phản hồi hoặc thiếu boolean là trạng thái riêng. Không gửi request thật.

1. Mở thư mục trên máy tính. Đọc oracle đầy đủ trong model.mjs và dự đoán kết quả fixture trong model.test.mjs.
2. Chạy lệnh sau; mong đợi bốn test đạt, không lỗi.

```sh
node --test model.test.mjs
```

3. So sánh với lời giải: 200 ready true là ready, 200 false là not-ready, 503 là http-error, payload sai là invalid-status.
4. Bài tập: Thử ready dạng chuỗi "true"; chứng minh không chấp nhận như boolean. Thêm test và chạy lại.
5. Xác minh thiết bị (chưa chạy): Khởi động Appium tương thích trong sandbox cục bộ, truy vấn endpoint status đã cấu hình, phân biệt sẵn sàng với tạo session driver thật.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp. Điều tra lỗi assertion theo hợp đồng. Tách bằng chứng giả lập khỏi native; không dùng dữ liệu khách hàng thật.
