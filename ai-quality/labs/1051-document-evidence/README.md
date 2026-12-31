# Lesson 1051 — Document AI testing: field extraction, page provenance and completeness

Kiểm thử AI tài liệu: trích trường, nguồn trang và độ đầy đủ

## Project files / Tệp dự án

<!-- sample-project-files:start -->
- [`fixture.json`](fixture.json)
- [`lab.test.mjs`](lab.test.mjs)
<!-- sample-project-files:end -->

## English

**Prerequisites:** Node.js 22+, standard library. fixture.json is a synthetic human-transcribed two-page table.

**Run:** `node --test lab.test.mjs`

**Expected and verification:** Two offline evaluator tests passed: every expected page/row unique and supported; omitted or duplicate row, wrong page, wrong type and invented row fail.

**Exercise and solution direction:** Add a record with correct SKU but wrong page and predict unsupported-value; remove one record and verify completeness fails.

**Troubleshooting:** Match both page and row to exact typed fields, check full coverage; this is not PDF parsing or OCR accuracy.

All examples use synthetic local fixtures and controlled inputs. No production system, credentials, paid model calls or live customer data.

## Tiếng Việt

**Điều kiện:** Node.js 22+, thư viện chuẩn. fixture.json là bảng hai trang giả lập do người gán.

**Chạy:** `node --test lab.test.mjs`

**Kết quả mong đợi và xác minh:** Hai test evaluator offline đạt: mọi page/row đúng duy nhất có căn cứ; thiếu/trùng hàng, sai trang/kiểu và hàng bịa trượt.

**Bài tập và hướng giải:** Thêm SKU đúng nhưng sai trang, dự đoán unsupported-value; bỏ một hàng và kiểm completeness trượt.

**Khắc phục:** Khớp page và row với trường kiểu chính xác, kiểm đủ; không phải phân tích PDF hay độ chính xác OCR.

Chỉ fixture giả lập cục bộ và dữ liệu kiểm soát; không dùng hệ thống thật, thông tin xác thực, model trả phí hay dữ liệu khách thật.
