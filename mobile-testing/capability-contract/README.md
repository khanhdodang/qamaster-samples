# W3C mobile capability contract / Hợp đồng capability di động W3C

Canonical lesson 724. MIT. Requires Node.js 22+ on a computer; no dependencies, network or native device required. Synthetic model only; no actual Android/iOS or Appium execution. / Bài học chuẩn 724. MIT. Cần Node.js 22+ trên máy tính; không cần phụ thuộc, mạng hay thiết bị native. Chỉ mô hình giả lập; chưa chạy Android/iOS hoặc Appium thật.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** Validate illustrative flat Appium capability objects: Android uses UiAutomator2 and .apk, iOS uses XCUITest and .app or .ipa; appium:udid is explicit. Reject unprefixed vendor keys.

1. Open this folder on a computer. Inspect the complete oracle in model.mjs and predict each fixture in model.test.mjs.
2. Run the following command; expected four passing checks, zero failures.

```sh
node --test model.test.mjs
```

3. Compare your output with the worked solution: Android and iOS valid fixtures pass; mismatched driver fails; an unprefixed automationName fails. File existence and signing are not checked.
4. Exercise: Supply an Android capability using an .ipa path; check app mismatch without starting a session. Add a test and run again.
5. Device follow-up (not executed): Confirm installed driver/version, app artifact and target ID in the authorized local setup; create a real session only after prerequisites are satisfied.

**Troubleshooting:** Confirm Node 22+, current directory and file names. Investigate assertion failures against the contract. Keep synthetic and native evidence separate; never use real customer data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Kiểm tra capability Appium phẳng minh họa: Android dùng UiAutomator2 và .apk, iOS dùng XCUITest và .app hoặc .ipa; appium:udid rõ ràng. Từ chối key vendor thiếu prefix.

1. Mở thư mục trên máy tính. Đọc oracle đầy đủ trong model.mjs và dự đoán kết quả fixture trong model.test.mjs.
2. Chạy lệnh sau; mong đợi bốn test đạt, không lỗi.

```sh
node --test model.test.mjs
```

3. So sánh với lời giải: Fixture Android và iOS hợp lệ đạt; driver không khớp lỗi; automationName thiếu prefix lỗi. Không kiểm tra tệp tồn tại và ký.
4. Bài tập: Cung cấp capability Android với đường dẫn .ipa; kiểm tra app không khớp mà không tạo session. Thêm test và chạy lại.
5. Xác minh thiết bị (chưa chạy): Xác nhận driver/phiên bản, artifact app và ID đích trong môi trường cục bộ được phép; chỉ tạo session thật khi đủ điều kiện.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp. Điều tra lỗi assertion theo hợp đồng. Tách bằng chứng giả lập khỏi native; không dùng dữ liệu khách hàng thật.
