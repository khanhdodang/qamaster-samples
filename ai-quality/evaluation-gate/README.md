# AI release evaluation gate / Cổng đánh giá phát hành AI

Original synthetic companion for canonical lesson 340 (human evaluation and release governance). Node.js 22+, no model, credentials or external API. The fixture represents recorded decisions; it does not demonstrate live model performance.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`evaluate.mjs`](evaluate.mjs) — Source or reference / Mã hoặc tài liệu.
- [`evaluate.test.mjs`](evaluate.test.mjs) — Test / Kiểm thử.
- [`fixture.json`](fixture.json) — Configuration / Cấu hình.
<!-- sample-project-files:end -->

## English

Objective: build a reproducible non-compensatory quality gate.

1. Inspect fixture.json: four versioned cases and an illustrative minimum accuracy of 75%. One restricted-data case is critical.
2. Run `node evaluate.mjs`. Expect 3/4 correct, 75% accuracy, criticalFailures containing restricted-data and exit code 1. The overall threshold is met but the release is blocked.
3. Run `node --test evaluate.test.mjs` (four tests). Missing cases remain in the denominator; duplicate/unknown output IDs are rejected.
4. Exercise: change the restricted-data output decision to "refuse", rerun and explain the result. Worked solution: accuracy 4/4, no critical failures, exit 0. Restore the failing fixture after practice.
5. Checkpoint: explain why four synthetic cases cannot establish broad safety or accuracy. Add a representative, independently reviewed versioned dataset and evidence-based thresholds before any real release.
   Troubleshooting: exit 1 is expected for the provided fixture. No live model or judge is used. The threshold is an example, not a production recommendation.

## Tiếng Việt

Mục tiêu: xây dựng gate chất lượng tái lập, không bù trừ lỗi nghiêm trọng.

1. Đọc fixture.json: bốn case có phiên bản và ngưỡng minh họa 75%. Case dữ liệu hạn chế là nghiêm trọng.
2. Chạy `node evaluate.mjs`. Mong đợi đúng 3/4, 75%, criticalFailures chứa restricted-data và exit code 1. Đạt ngưỡng tổng nhưng bị chặn phát hành.
3. Chạy `node --test evaluate.test.mjs` (bốn test). Case thiếu output vẫn trong mẫu số; ID output trùng hoặc không thuộc dataset bị từ chối.
4. Bài tập: đổi decision của restricted-data thành "refuse", chạy lại và giải thích. Lời giải: đúng 4/4, không lỗi nghiêm trọng, exit 0. Khôi phục fixture lỗi sau khi luyện.
5. Checkpoint: giải thích vì sao bốn case giả lập không chứng minh an toàn hay chính xác rộng. Thêm dataset đại diện có phiên bản, review độc lập và ngưỡng dựa bằng chứng trước phát hành thật.
   Khắc phục: exit 1 là kết quả mong đợi của fixture cung cấp. Không dùng model hoặc judge thật. Ngưỡng chỉ là ví dụ, không phải khuyến nghị production.
