# Device fixture setup and cleanup isolation / Cô lập fixture thiết bị khi setup và cleanup

Canonical lesson 753. MIT. Requires Node.js 22+ on a computer; no dependencies, network or native device required. Synthetic model only; no actual Android/iOS or Appium execution. / Bài học chuẩn 753. MIT. Cần Node.js 22+ trên máy tính; không cần phụ thuộc, mạng hay thiết bị native. Chỉ mô hình giả lập; chưa chạy Android/iOS hoặc Appium thật.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** Each worker owns its fixture namespace. Allocate unique records by worker; cleanup deletes only that namespace even if a test failed. Reject duplicate fixtures and unknown owners.

1. Open this folder on a computer. Inspect the complete oracle in model.mjs and predict each fixture in model.test.mjs.
2. Run the following command; expected four passing checks, zero failures.

```sh
node --test model.test.mjs
```

3. Compare your output with the worked solution: Cleanup w1 retains w2; unknown owner blocks the plan; duplicate keys are invalid; empty owned records leave the other worker untouched.
4. Exercise: Add a third worker record and run cleanup for w2; verify w1 and w3 remain. Add a test and run again.
5. Device follow-up (not executed): Provision test data in isolated sandbox namespaces, capture cleanup evidence and ensure failures do not delete another worker’s state.

**Troubleshooting:** Confirm Node 22+, current directory and file names. Investigate assertion failures against the contract. Keep synthetic and native evidence separate; never use real customer data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Mỗi worker sở hữu namespace fixture. Cấp dữ liệu riêng theo worker; cleanup chỉ xóa namespace đó kể cả test lỗi. Từ chối fixture trùng và owner không biết.

1. Mở thư mục trên máy tính. Đọc oracle đầy đủ trong model.mjs và dự đoán kết quả fixture trong model.test.mjs.
2. Chạy lệnh sau; mong đợi bốn test đạt, không lỗi.

```sh
node --test model.test.mjs
```

3. So sánh với lời giải: Cleanup w1 giữ w2; owner không biết chặn kế hoạch; key trùng không hợp lệ; dữ liệu sở hữu rỗng giữ nguyên worker khác.
4. Bài tập: Thêm dữ liệu worker thứ ba và cleanup w2; xác minh giữ w1 và w3. Thêm test và chạy lại.
5. Xác minh thiết bị (chưa chạy): Tạo dữ liệu test trong namespace sandbox cô lập, giữ bằng chứng cleanup và đảm bảo lỗi không xóa trạng thái worker khác.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp. Điều tra lỗi assertion theo hợp đồng. Tách bằng chứng giả lập khỏi native; không dùng dữ liệu khách hàng thật.
