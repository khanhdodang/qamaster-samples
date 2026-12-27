# Bounded scroll-to-element algorithm / Thuật toán cuộn tìm phần tử có giới hạn

Canonical lesson 734. MIT. Requires Node.js 22+ on a computer; no dependencies, network or native device required. Synthetic model only; no actual Android/iOS or Appium execution. / Bài học chuẩn 734. MIT. Cần Node.js 22+ trên máy tính; không cần phụ thuộc, mạng hay thiết bị native. Chỉ mô hình giả lập; chưa chạy Android/iOS hoặc Appium thật.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** Given simulated viewport snapshots, stop when target ID appears; allow at most three swipes after initial view and stop early if consecutive snapshots are identical. Never loop forever.

1. Open this folder on a computer. Inspect the complete oracle in model.mjs and predict each fixture in model.test.mjs.
2. Run the following command; expected four passing checks, zero failures.

```sh
node --test model.test.mjs
```

3. Compare your output with the worked solution: Target at start needs zero swipes; target after two needs two; repeated end view gives stuck; target after fourth is outside budget.
4. Exercise: Add target to the third swipe view and assert success at the inclusive limit. Add a test and run again.
5. Device follow-up (not executed): Run bounded scroll against an authorized native list, record screenshot or visible IDs and verify viewport movement and final action.

**Troubleshooting:** Confirm Node 22+, current directory and file names. Investigate assertion failures against the contract. Keep synthetic and native evidence separate; never use real customer data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Với snapshot viewport giả lập, dừng khi ID đích xuất hiện; tối đa ba lần vuốt sau màn hình đầu và dừng sớm nếu snapshot liên tiếp giống nhau. Không lặp vô hạn.

1. Mở thư mục trên máy tính. Đọc oracle đầy đủ trong model.mjs và dự đoán kết quả fixture trong model.test.mjs.
2. Chạy lệnh sau; mong đợi bốn test đạt, không lỗi.

```sh
node --test model.test.mjs
```

3. So sánh với lời giải: Đích ngay đầu cần 0 lần vuốt; đích sau hai cần hai; view cuối lặp là stuck; đích sau lần bốn ngoài ngân sách.
4. Bài tập: Thêm đích vào view lần vuốt thứ ba và assert thành công đúng giới hạn. Thêm test và chạy lại.
5. Xác minh thiết bị (chưa chạy): Chạy cuộn giới hạn với danh sách native được duyệt, ghi ảnh hoặc ID hiển thị, xác minh viewport di chuyển và thao tác cuối.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp. Điều tra lỗi assertion theo hợp đồng. Tách bằng chứng giả lập khỏi native; không dùng dữ liệu khách hàng thật.
