# Hybrid WebView context selection / Chọn context WebView lai

Canonical lesson 742. MIT. Requires Node.js 22+ on a computer; no dependencies, network or native device required. Synthetic model only; no actual Android/iOS or Appium execution. / Bài học chuẩn 742. MIT. Cần Node.js 22+ trên máy tính; không cần phụ thuộc, mạng hay thiết bị native. Chỉ mô hình giả lập; chưa chạy Android/iOS hoặc Appium thật.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** Use mock context list with native screen and named BookCart webview. Select exactly one matching WebView, run synthetic check and restore NATIVE_APP even on a check failure. Ambiguous contexts are blocked.

1. Open this folder on a computer. Inspect the complete oracle in model.mjs and predict each fixture in model.test.mjs.
2. Run the following command; expected four passing checks, zero failures.

```sh
node --test model.test.mjs
```

3. Compare your output with the worked solution: One matching WebView switches and restores; a missing or duplicate context never switches; an error still returns to native.
4. Exercise: Supply only a third-party WebView and verify no context switch. Add a test and run again.
5. Device follow-up (not executed): Inspect available contexts in an approved hybrid test build; identify owned WebView and verify state before/after switching and subsequent native command.

**Troubleshooting:** Confirm Node 22+, current directory and file names. Investigate assertion failures against the contract. Keep synthetic and native evidence separate; never use real customer data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Dùng danh sách context mock gồm màn hình native và WebView BookCart có tên. Chọn đúng một WebView khớp, chạy kiểm tra giả lập và trả NATIVE_APP kể cả khi lỗi. Context mơ hồ bị chặn.

1. Mở thư mục trên máy tính. Đọc oracle đầy đủ trong model.mjs và dự đoán kết quả fixture trong model.test.mjs.
2. Chạy lệnh sau; mong đợi bốn test đạt, không lỗi.

```sh
node --test model.test.mjs
```

3. So sánh với lời giải: Một WebView khớp chuyển và khôi phục; thiếu hoặc trùng không chuyển; lỗi vẫn quay về native.
4. Bài tập: Chỉ cung cấp WebView bên thứ ba và xác minh không chuyển context. Thêm test và chạy lại.
5. Xác minh thiết bị (chưa chạy): Xem context có sẵn trên build hybrid được duyệt; xác định WebView thuộc app, xác minh trạng thái trước/sau chuyển và lệnh native tiếp theo.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp. Điều tra lỗi assertion theo hợp đồng. Tách bằng chứng giả lập khỏi native; không dùng dữ liệu khách hàng thật.
