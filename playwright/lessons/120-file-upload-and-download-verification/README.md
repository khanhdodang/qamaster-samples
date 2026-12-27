# Lesson 120 — File upload and download verification

Status: implementation added; execution not yet verified.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`tests/`](tests/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Prerequisites: Node.js 22+, npm, Chromium installation access.
Run from this directory:

```sh
npm ci
npx playwright install chromium
npx playwright test --browser=chromium
```

Expected: one passing test. The local page accepts an in-memory synthetic text file, displays its name and contents, and generates a report download. The test registers the download listener before clicking, saves to a test-specific output path and compares exact bytes. No external target or credentials.
Troubleshooting: if Chromium is missing, repeat the install command; on Linux install required browser system dependencies. If a download times out, check the event listener is registered before clicking.
Exercise: change the fixture name and payload. Solution: update both the setInputFiles values and the expected status; keep the download assertion independent.

## Tiếng Việt

Yêu cầu: Node.js 22+, npm và Chromium. Chạy ba lệnh ở trên trong thư mục này.
Kết quả mong đợi: một bài kiểm thử thành công. Trang cục bộ nhận tệp văn bản giả lập, hiển thị tên và nội dung, sau đó tạo tệp báo cáo. Đăng ký sự kiện tải xuống trước khi nhấn liên kết; lưu vào thư mục kết quả riêng và so sánh nội dung chính xác. Không dùng dữ liệu thật hoặc thông tin đăng nhập.
Khắc phục: cài Chromium nếu thiếu; trên Linux kiểm tra thư viện hệ thống. Nếu hết thời gian chờ tải xuống, kiểm tra thứ tự đăng ký sự kiện.
Bài tập: đổi tên và nội dung tệp. Lời giải: cập nhật dữ liệu setInputFiles và giá trị status mong đợi; giữ kiểm tra tải xuống độc lập.
