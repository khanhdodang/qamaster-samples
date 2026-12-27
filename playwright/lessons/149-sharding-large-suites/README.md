# Lesson 149 — Sharding large suites

Execution unverified.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`playwright.config.ts`](playwright.config.ts) — Configuration / Cấu hình.
- [`shard-coverage.mjs`](shard-coverage.mjs) — Source or reference / Mã hoặc tài liệu.
- [`shard-coverage.svg`](shard-coverage.svg) — Fixture or asset / Fixture hoặc tài nguyên.
- [`shard-coverage.test.mjs`](shard-coverage.test.mjs) — Test / Kiểm thử.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Node.js 22+, npm. Run from this directory: `npm ci`, `npx playwright install chromium`, `npx playwright test`.
Expected four passes in full run. Run npx playwright test --shard=1/2 --reporter=list and then --shard=2/2 --reporter=list; each selects two tests. For report merging run each shard with --reporter=blob and distinct PLAYWRIGHT_BLOB_OUTPUT_DIR values, collect ZIPs into one directory, then npx playwright merge-reports --reporter=html ./collected. Exercise: add two cases and expect three per shard.
Troubleshooting: install browser system dependencies if missing; inspect assertion output. Synthetic local targets only.

## Tiếng Việt

Node.js 22+, npm. Chạy các lệnh trên trong thư mục này.
Mong đợi bốn test thành công. Chạy --shard=1/2 --reporter=list rồi --shard=2/2 --reporter=list; mỗi shard chọn hai test. Để gộp báo cáo, dùng --reporter=blob và PLAYWRIGHT_BLOB_OUTPUT_DIR riêng, gom ZIP vào collected rồi chạy npx playwright merge-reports --reporter=html ./collected. Bài tập: thêm hai case, mong đợi ba test mỗi shard.
Khắc phục: cài thư viện hệ thống nếu thiếu; xem kết quả assertion. Chỉ dùng trang giả lập cục bộ.

## Offline lab: prove coverage, not just counts / Bài thực hành ngoại tuyến

![Shard coverage / Độ bao phủ shard](shard-coverage.svg)

### English

Run `node --test shard-coverage.test.mjs` with Node 22+; no browser, installation or network is needed. Expected: nine passing checks (the browser exercise above has a separate execution status).

Beginner: compare workers (within one machine) with shards (separate invocations, potentially separate machines). All shards must use the same test selection, project configuration and revision. With fullyParallel enabled, Playwright can distribute individual tests; otherwise distribution is primarily at file level. Equal numbers of tests do not guarantee equal runtime.

Intermediate exercise: a release job expects alpha, beta, gamma, delta. Shard 1 reports alpha and beta; shard 2 reports beta and delta. Both report two passing tests. Predict the coverage gate output before reading the solution.

Solution: duplicate beta and missing gamma; see the third test. Count alone would falsely approve this release. Compare exact identities and reject any overlap. Then restore gamma to shard 2 and rerun.

Advanced exercise: simulate a stale revision, incorrect shard denominator, a skipped test and a duplicated artifact. Run the negative tests. Explain why even an HTML report alone is insufficient evidence.

Solution: each defect is rejected independently by the corresponding test. Collect one finalized artifact per shard, use a fresh directory per run, and compare against an independent inventory obtained before sharding (e.g. `npx playwright test --list`). Keep project/file/title/repeat identity unique in a real suite. Normalize each logical test to one final outcome; retain retry history separately. This strict gate rejects skipped or failed tests; if flaky outcomes are normalized separately, reject them or explicitly document the policy. The fixture manifests in this lab are synthetic, not parsed Playwright blob reports; adapting a reporter to the normalized format is a follow-up exercise, not built-in Playwright behavior.

Troubleshooting: if the merged HTML report lists fewer cases than the baseline, inspect upload failures, mismatched revisions and filters before increasing retries. If a shard is slow, measure duration per test/file and inspect shared resource contention before adding workers. No cloud service required.

### Tiếng Việt

Chạy `node --test shard-coverage.test.mjs` với Node 22+; không cần trình duyệt, cài đặt thư viện hay kết nối mạng. Mong đợi chín kiểm tra thành công (bài tập trình duyệt ở trên có trạng thái xác minh riêng).

Cơ bản: phân biệt worker (trong một máy) và shard (các lần gọi riêng, có thể trên nhiều máy). Mọi shard phải dùng cùng bộ lọc test, cấu hình project và phiên bản mã. Với fullyParallel, Playwright có thể phân phối từng test; nếu tắt, chủ yếu phân phối theo tệp. Số lượng bằng nhau không có nghĩa thời gian bằng nhau.

Bài tập trung cấp: công việc phát hành cần alpha, beta, gamma, delta. Shard 1 báo alpha và beta; shard 2 báo beta và delta. Cả hai báo hai test thành công. Hãy dự đoán kết quả trước khi xem lời giải.

Lời giải: trùng beta, thiếu gamma; xem kiểm tra thứ ba. Chỉ đếm số lượng sẽ duyệt phát hành sai. Đối chiếu chính xác ID và từ chối mọi trường hợp trùng lặp. Sau đó khôi phục gamma ở shard 2 và chạy lại.

Bài tập nâng cao: mô phỏng phiên bản cũ, sai tổng số shard, test bị bỏ qua và artifact trùng. Chạy các kiểm tra âm tính. Giải thích vì sao riêng báo cáo HTML chưa đủ bằng chứng.

Lời giải: mỗi lỗi bị từ chối riêng trong kiểm tra tương ứng. Thu một artifact hoàn tất cho mỗi shard, dùng thư mục mới cho mỗi lần chạy, đối chiếu danh sách độc lập trước khi chia shard (ví dụ `npx playwright test --list`). Trong bộ test thực, định danh theo project/tệp/tiêu đề/lần lặp phải duy nhất. Chuẩn hóa mỗi test logic thành một kết quả cuối, giữ lịch sử retry riêng. Cổng nghiêm ngặt này từ chối test bỏ qua hoặc thất bại; nếu chuẩn hóa flaky thành trạng thái riêng, hãy từ chối hoặc ghi rõ chính sách. Manifest ở đây là dữ liệu giả lập, không phải bộ phân tích báo cáo blob Playwright; viết reporter chuyển sang định dạng chuẩn là bài tập mở rộng, không phải hành vi mặc định của Playwright.

Khắc phục: nếu báo cáo HTML gộp có ít test hơn danh sách gốc, kiểm tra lỗi tải artifact, phiên bản không khớp và bộ lọc trước khi tăng retry. Nếu shard chạy chậm, đo thời gian từng test/tệp và kiểm tra tranh chấp tài nguyên trước khi tăng worker. Không cần dịch vụ đám mây.
