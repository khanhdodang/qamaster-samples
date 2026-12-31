# Lesson 1050 — Multimodal AI evaluation: image labels and bounding-box overlap

Đánh giá AI đa phương thức: nhãn ảnh và độ chồng bounding box

## Project files / Tệp dự án

<!-- sample-project-files:start -->
- [`fixture.svg`](fixture.svg)
- [`lab.test.mjs`](lab.test.mjs)
<!-- sample-project-files:end -->

## English

**Prerequisites:** Node.js 22+, standard library. Open the original synthetic SVG and compare recorded predictions to human box.

**Run:** `node --test lab.test.mjs`

**Expected and verification:** Three offline evaluator checks passed: correct exact box IoU 1, wrong label/outside/invalid fails, 0.5 overlap passes at explicit threshold.

**Exercise and solution direction:** Predict IoU for half-width box, then shift outside; explain why correct text alone does not establish localization.

**Troubleshooting:** Use one coordinate convention and inspect label and localization separately; no model inference is run.

All examples use synthetic local fixtures and controlled inputs. No production system, credentials, paid model calls or live customer data.

## Tiếng Việt

**Điều kiện:** Node.js 22+, thư viện chuẩn. Mở SVG giả lập gốc, so dự đoán ghi sẵn với box người gán.

**Chạy:** `node --test lab.test.mjs`

**Kết quả mong đợi và xác minh:** Ba test evaluator offline đạt: box đúng IoU 1, nhãn sai/ngoài/box sai trượt, chồng 0.5 đạt ngưỡng định rõ.

**Bài tập và hướng giải:** Dự đoán IoU box nửa rộng rồi dịch ra ngoài; giải thích vì sao text đúng không chứng minh định vị.

**Khắc phục:** Dùng cùng hệ tọa độ và kiểm nhãn/định vị riêng; không chạy suy luận model.

Chỉ fixture giả lập cục bộ và dữ liệu kiểm soát; không dùng hệ thống thật, thông tin xác thực, model trả phí hay dữ liệu khách thật.
