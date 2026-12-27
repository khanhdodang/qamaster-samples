# Mobile flaky-run triage / Phân loại lượt chạy di động không ổn định

Canonical lesson 748. MIT. Requires Node.js 22+ on a computer; no dependencies, network or native device required. Synthetic model only; no actual Android/iOS or Appium execution. / Bài học chuẩn 748. MIT. Cần Node.js 22+ trên máy tính; không cần phụ thuộc, mạng hay thiết bị native. Chỉ mô hình giả lập; chưa chạy Android/iOS hoặc Appium thật.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** For a single candidate build/device pair, classify test-attempt sequences: a fail then pass is flaky; only fails is reproducible-failure; infrastructure errors alone are blocked; all passes is stable-observed, not proof of future reliability.

1. Open this folder on a computer. Inspect the complete oracle in model.mjs and predict each fixture in model.test.mjs.
2. Run the following command; expected four passing checks, zero failures.

```sh
node --test model.test.mjs
```

3. Compare your output with the worked solution: Fail/pass remains flaky and is not green. Infrastructure-only is blocked; pass plus infra needs investigation, not stable.
4. Exercise: Add infra to two passes; confirm the result is inconclusive rather than stable. Add a test and run again.
5. Device follow-up (not executed): Compare evidence per attempt on the same approved device and build; inspect logs and classify root cause before deciding retry policy.

**Troubleshooting:** Confirm Node 22+, current directory and file names. Investigate assertion failures against the contract. Keep synthetic and native evidence separate; never use real customer data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Với một cặp build/thiết bị ứng viên, phân loại chuỗi lần test: fail rồi pass là flaky; chỉ fail là lỗi tái hiện; chỉ lỗi hạ tầng là blocked; toàn pass là ổn định quan sát, không chứng minh tương lai.

1. Mở thư mục trên máy tính. Đọc oracle đầy đủ trong model.mjs và dự đoán kết quả fixture trong model.test.mjs.
2. Chạy lệnh sau; mong đợi bốn test đạt, không lỗi.

```sh
node --test model.test.mjs
```

3. So sánh với lời giải: Fail/pass vẫn flaky và không xanh. Chỉ infra là blocked; pass kèm infra cần điều tra, không ổn định.
4. Bài tập: Thêm infra vào hai pass; xác nhận kết quả inconclusive thay vì stable. Thêm test và chạy lại.
5. Xác minh thiết bị (chưa chạy): So bằng chứng từng lần trên cùng build và thiết bị được duyệt; xem log và phân loại nguyên nhân trước khi quyết định retry.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp. Điều tra lỗi assertion theo hợp đồng. Tách bằng chứng giả lập khỏi native; không dùng dữ liệu khách hàng thật.
