# Lesson 143 — Date, timezone and locale testing

Execution unverified.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`calendar-boundary.mjs`](calendar-boundary.mjs) — Source or reference / Mã hoặc tài liệu.
- [`calendar-boundary.svg`](calendar-boundary.svg) — Fixture or asset / Fixture hoặc tài nguyên.
- [`calendar-boundary.test.mjs`](calendar-boundary.test.mjs) — Test / Kiểm thử.
- [`package.json`](package.json) — Configuration / Cấu hình.
- [`playwright.config.ts`](playwright.config.ts) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Node.js 22+, npm. Run from this directory: `npm ci`, `npx playwright install chromium`, `npx playwright test`.
Expected two passes. Fixed UTC instant avoids dependence on wall clock. Exercise: change instant to 2026-01-01T12:00:00Z; both dates should be 2026-1-1. Locale and timezone are independent settings.
Troubleshooting: install browser system dependencies if missing; inspect assertion output. Synthetic local targets only.

## Tiếng Việt

Node.js 22+, npm. Chạy các lệnh trên trong thư mục này.
Mong đợi hai test thành công. Dùng thời điểm UTC cố định. Bài tập: đổi thành 2026-01-01T12:00:00Z; cả hai ngày là 2026-1-1. Locale và múi giờ là hai cấu hình độc lập.
Khắc phục: cài thư viện hệ thống nếu thiếu; xem kết quả assertion. Chỉ dùng trang giả lập cục bộ.

## Offline calendar boundary lab / Bài thực hành ranh giới ngày ngoại tuyến

![Same instant, different local date](calendar-boundary.svg)

### English

Run `node --test calendar-boundary.test.mjs` with Node 22+; expected eight passes. No browser, network or npm install is required. On POSIX systems repeat with `TZ=UTC node --test calendar-boundary.test.mjs` and `TZ=America/Los_Angeles node --test calendar-boundary.test.mjs`; changing the host timezone must not change results.

Beginner: predict the Vietnam business date for 2025-12-31T16:59:59Z and 2025-12-31T17:00:00Z. Solution: December 31 and January 1 respectively, because Vietnam is UTC+7. Check the first two tests.

Intermediate: change locale to vi-VN, en-US or ar-EG with the same zone. Solution: display order and digits may differ; the business date does not. Use formatToParts and explicitly choose Gregorian calendar and Latin digits for an invariant key. Do not compare a localized string to a UTC timestamp.

Advanced: compute the length of the New York local day on March 8 and November 1, 2026. Solution: 23 and 25 hours respectively; the fifth and sixth tests compare UTC instants for consecutive local midnight. The repeated hour in autumn is ambiguous without an offset. Reject offset-free timestamps rather than silently interpreting using the runner's zone. This helper is a teaching oracle for valid ISO instants, not a general strict date parser or scheduler.

For Playwright browser integration, use browser context timezoneId and locale separately, and fix the instant with page.clock.setFixedTime before app startup if the application reads Date.now(). A fixed browser clock does not freeze the server clock. If results drift across machines, check timezone database/ICU versions and the product's explicitly agreed business zone; never paper over a mismatch with arbitrary sleeps.

### Tiếng Việt

Chạy `node --test calendar-boundary.test.mjs` với Node 22+; mong đợi tám kiểm tra đạt. Không cần trình duyệt, mạng hay npm install. Trên POSIX, lặp lại với `TZ=UTC node --test calendar-boundary.test.mjs` và `TZ=America/Los_Angeles node --test calendar-boundary.test.mjs`; đổi múi giờ máy chạy không được làm thay đổi kết quả.

Cơ bản: dự đoán ngày nghiệp vụ Việt Nam tại 2025-12-31T16:59:59Z và 2025-12-31T17:00:00Z. Lời giải: lần lượt 31/12 và 1/1 vì Việt Nam là UTC+7. Kiểm tra hai test đầu.

Trung cấp: đổi locale thành vi-VN, en-US hoặc ar-EG trong cùng múi giờ. Lời giải: thứ tự hiển thị và chữ số có thể khác; ngày nghiệp vụ không đổi. Dùng formatToParts, chọn rõ lịch Gregory và chữ số Latin cho khóa bất biến. Không so sánh chuỗi bản địa hóa với timestamp UTC.

Nâng cao: tính độ dài ngày địa phương New York ngày 8/3 và 1/11/2026. Lời giải: lần lượt 23 và 25 giờ; test thứ năm và sáu so sánh hai thời điểm UTC ứng với nửa đêm liên tiếp. Giờ bị lặp vào mùa thu mơ hồ nếu không có offset. Từ chối timestamp thiếu offset thay vì ngầm dùng múi giờ máy chạy. Hàm này là oracle học tập cho thời điểm ISO hợp lệ, không phải bộ phân tích ngày nghiêm ngặt hay bộ lập lịch tổng quát.

Để tích hợp trình duyệt Playwright, đặt timezoneId và locale độc lập trong browser context, cố định thời điểm bằng page.clock.setFixedTime trước khi ứng dụng khởi động nếu ứng dụng đọc Date.now(). Đồng hồ trình duyệt cố định không đóng băng đồng hồ máy chủ. Nếu kết quả khác giữa máy, kiểm tra phiên bản cơ sở dữ liệu múi giờ/ICU và múi giờ nghiệp vụ đã thống nhất; không che lỗi bằng thời gian chờ tùy ý.
