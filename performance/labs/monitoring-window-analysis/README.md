# Monitoring window analysis / Phân tích cửa sổ giám sát

English: Use Node 22+; no dependencies. Run `node --test model.test.mjs`. The synthetic dataset compares three aligned steady windows against p95 ≤ 800 ms, throughput ≥ 250 RPS, and errors ≤ 1%. These are scenario-specific example gates, not universal SLOs. Window 1 passes; window 2 fails latency and errors, although throughput meets target. Window 3 fails latency and throughput and has high generator CPU; do not blame the service without validating generator health. CPU/pool wait signals generate hypotheses, not proven causes. Inspect report with `node --input-type=module -e "import {evaluate,synthetic} from './model.mjs'; console.log(JSON.stringify(evaluate(synthetic),null,2))"`. Exercise: adjust window 2 p95 to 800 and errors to 1; expect the gate to pass, but the diagnostic hypotheses remain. Check shared workload, version, wall-clock window, traces and query/pool metrics before recommending a fix. No monitoring service or production data is required.

Tiếng Việt: Dùng Node 22+; không phụ thuộc. Chạy `node --test model.test.mjs`. Dữ liệu giả lập so ba cửa sổ steady đồng nhất với p95 ≤ 800 ms, thông lượng ≥ 250 RPS và lỗi ≤ 1%. Đây là ngưỡng ví dụ riêng, không phải SLO phổ quát. Cửa sổ 1 đạt; cửa sổ 2 lỗi độ trễ và lỗi dù thông lượng đạt. Cửa sổ 3 lỗi độ trễ và thông lượng, CPU máy phát tải cao; không đổ lỗi dịch vụ trước khi kiểm tra máy phát. CPU/thời gian đợi pool chỉ tạo giả thuyết, chưa chứng minh nguyên nhân. Xem báo cáo với `node --input-type=module -e "import {evaluate,synthetic} from './model.mjs'; console.log(JSON.stringify(evaluate(synthetic),null,2))"`. Bài tập: đổi p95 cửa sổ 2 thành 800 và lỗi thành 1; gate đạt nhưng giả thuyết chẩn đoán vẫn còn. Kiểm workload, phiên bản, cửa sổ thời gian, trace và query/pool trước đề xuất sửa. Không cần hệ thống giám sát hoặc dữ liệu production.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->
