# Device lab capacity and wave planning / Lập năng lực lab thiết bị và đợt chạy

Canonical lesson 764. MIT. Requires Node.js 22+ on a computer; no dependencies, network or native device required. Synthetic model only; no actual Android/iOS or Appium execution. / Bài học chuẩn 764. MIT. Cần Node.js 22+ trên máy tính; không cần phụ thuộc, mạng hay thiết bị native. Chỉ mô hình giả lập; chưa chạy Android/iOS hoặc Appium thật.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** Plan equal-duration test batches by device slot count. Each wave occupies one batch per slot; minutes = ceil(batches/slots) × (test minutes + reset minutes). Inputs must be nonnegative integers; slots and test duration positive.

1. Open this folder on a computer. Inspect the complete oracle in model.mjs and predict each fixture in model.test.mjs.
2. Run the following command; expected four passing checks, zero failures.

```sh
node --test model.test.mjs
```

3. Compare your output with the worked solution: 10 batches, 4 slots, 12+3 minutes gives three waves and 45 minutes. Zero batches gives zero; invalid slots reject.
4. Exercise: Increase slots from 4 to 5 and verify two waves and 30 minutes; explain why device overhead still matters. Add a test and run again.
5. Device follow-up (not executed): Measure actual per-device reset and test durations in the authorized lab, then compare estimated and observed waves; include queue time and device failures separately.

**Troubleshooting:** Confirm Node 22+, current directory and file names. Investigate assertion failures against the contract. Keep synthetic and native evidence separate; never use real customer data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Lập kế hoạch batch test cùng thời lượng theo số slot thiết bị. Mỗi đợt dùng một batch mỗi slot; phút = ceil(batch/slot) × (phút test + phút reset). Đầu vào số nguyên không âm; slot và thời lượng test dương.

1. Mở thư mục trên máy tính. Đọc oracle đầy đủ trong model.mjs và dự đoán kết quả fixture trong model.test.mjs.
2. Chạy lệnh sau; mong đợi bốn test đạt, không lỗi.

```sh
node --test model.test.mjs
```

3. So sánh với lời giải: 10 batch, 4 slot, 12+3 phút tạo ba đợt và 45 phút. Không batch cho 0; slot sai bị từ chối.
4. Bài tập: Tăng slot từ 4 lên 5, xác minh hai đợt và 30 phút; giải thích overhead thiết bị vẫn quan trọng. Thêm test và chạy lại.
5. Xác minh thiết bị (chưa chạy): Đo thời gian reset và test thực trên từng thiết bị trong lab được phép, so đợt ước tính và quan sát; tính thời gian hàng đợi và lỗi thiết bị riêng.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp. Điều tra lỗi assertion theo hợp đồng. Tách bằng chứng giả lập khỏi native; không dùng dữ liệu khách hàng thật.
