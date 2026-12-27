# Device coverage matrix / Ma trận thiết bị

Lesson 402 companion. Original synthetic exercise; execution unverified. Node.js 22+, no dependencies. Run `node --test matrix.test.mjs` from this directory. Expected: five passing tests (not an observed result).

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`matrix.mjs`](matrix.mjs) — Source or reference / Mã hoặc tài liệu.
- [`matrix.test.mjs`](matrix.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

Objective: choose devices within a test budget and expose uncovered platforms. Input: synthetic device IDs, platform, nonnegative risk score and integer slot budget. The example reserves one slot per platform (Android first when only one slot exists), then fills by descending risk. This is an illustrative policy, not a universal recommendation; real teams should use usage, OS support, hardware, accessibility and defect evidence.

1. Read matrix.mjs and the three synthetic devices in the tests.
2. Run the tests. Inspect selected IDs and uncoveredPlatforms.
3. Change the budget to one and explain why iOS remains uncovered.
4. Exercise: add an iOS device with risk 10 and budget 2. Solution: select a-old and the new iOS device; no uncovered platform. Add an assertion.
   Troubleshooting: run from this directory and use Node 22+. Duplicate IDs and negative budgets are rejected. No actual device coverage is implied.

## Tiếng Việt

Mục tiêu: chọn thiết bị theo ngân sách kiểm thử và xác định nền tảng chưa được bao phủ. Dữ liệu giả lập gồm ID, nền tảng, điểm rủi ro không âm và số suất kiểm thử nguyên. Ví dụ ưu tiên một suất cho mỗi nền tảng (Android trước nếu chỉ có một suất), sau đó chọn theo rủi ro giảm dần. Đây chỉ là chính sách minh họa; thực tế cần dữ liệu sử dụng, phiên bản hệ điều hành, phần cứng, khả năng tiếp cận và lỗi.

1. Đọc matrix.mjs và ba thiết bị giả lập trong bài kiểm thử.
2. Chạy lệnh trên, xem ID đã chọn và uncoveredPlatforms.
3. Đổi ngân sách thành một và giải thích vì sao iOS chưa được bao phủ.
4. Bài tập: thêm thiết bị iOS có điểm 10, ngân sách 2. Lời giải: chọn a-old và thiết bị iOS mới; không còn nền tảng chưa bao phủ. Thêm assertion.
   Khắc phục: chạy trong đúng thư mục với Node 22+. ID trùng và ngân sách âm bị từ chối. Không khẳng định đã kiểm thử thiết bị thật.
