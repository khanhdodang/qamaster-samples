# Lesson 207 — Boundary and equivalence partitions

Execution unverified. Node.js 22+, npm.

## English
Run `npm ci` then `npx playwright test`. This exercise contract defines price from 0 inclusive to 1,000,000 exclusive. The demo server validates only number type, so use a local validation function rather than assuming API behavior. See README.
The current shared demo server does not enforce the illustrative price boundaries; the test intentionally teaches identifying a contract/implementation mismatch.

Exercise: add one more negative case and its expected result.

## Tiếng Việt
Chạy `npm ci` rồi `npx playwright test`. Hợp đồng bài tập quy định giá từ 0 đến dưới 1.000.000. Server demo chỉ kiểm tra kiểu số, vì vậy dùng hàm validation cục bộ, không giả định API đã áp dụng quy tắc.
Bài tập: thêm một trường hợp không hợp lệ và kết quả mong đợi.
