# Isolated mobile test accounts / Tài khoản kiểm thử di động cô lập

Canonical lesson 707. MIT. Requires Node.js 22+ on a computer; no dependencies, network or native device required. Synthetic model only; no actual Android/iOS or Appium execution. / Bài học chuẩn 707. MIT. Cần Node.js 22+ trên máy tính; không cần phụ thuộc, mạng hay thiết bị native. Chỉ mô hình giả lập; chưa chạy Android/iOS hoặc Appium thật.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** Allocate unique sandbox accounts to workers by a stable worker index. Reject any non-sandbox environment, duplicate worker or insufficient accounts. Never allocate a customer account.

1. Open this folder on a computer. Inspect the complete oracle in model.mjs and predict each fixture in model.test.mjs.
2. Run the following command; expected four passing checks, zero failures.

```sh
node --test model.test.mjs
```

3. Compare your output with the worked solution: Workers w2,w1 get sandbox-2 and sandbox-1 by sorted order. Duplicate IDs or non-sandbox inventory blocks the plan.
4. Exercise: Add worker w3 with just two accounts; verify no partial allocation is emitted. Add a test and run again.
5. Device follow-up (not executed): Provision disposable accounts in an authorized test tenant and clear only each worker’s own records after execution.

**Troubleshooting:** Confirm Node 22+, current directory and file names. Investigate assertion failures against the contract. Keep synthetic and native evidence separate; never use real customer data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Cấp tài khoản sandbox riêng cho worker theo chỉ số ổn định. Từ chối môi trường khác sandbox, worker trùng hoặc thiếu tài khoản. Không cấp tài khoản khách hàng.

1. Mở thư mục trên máy tính. Đọc oracle đầy đủ trong model.mjs và dự đoán kết quả fixture trong model.test.mjs.
2. Chạy lệnh sau; mong đợi bốn test đạt, không lỗi.

```sh
node --test model.test.mjs
```

3. So sánh với lời giải: Worker w2,w1 nhận sandbox-2 và sandbox-1 theo thứ tự sắp. ID trùng hoặc kho ngoài sandbox chặn kế hoạch.
4. Bài tập: Thêm worker w3 khi chỉ có hai tài khoản; xác nhận không cấp một phần. Thêm test và chạy lại.
5. Xác minh thiết bị (chưa chạy): Tạo tài khoản dùng một lần trong tenant test được phép và chỉ dọn dữ liệu riêng worker sau chạy.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp. Điều tra lỗi assertion theo hợp đồng. Tách bằng chứng giả lập khỏi native; không dùng dữ liệu khách hàng thật.
