# Lesson 154 — Migration from brittle selectors

Execution unverified.

## English
Node.js 22+, npm. Run here: `npm ci`, `npx playwright install chromium`, `npx playwright test`.
Expected two passes. Compare the brittle selector .old > button with getByRole('button',{name:'Save',exact:true}); the former is absent after redesign. Exercise: add another wrapper and keep semantic locator unchanged.
Troubleshooting: inspect assertion output and install missing browser dependencies.

## Tiếng Việt
Node.js 22+, npm. Chạy các lệnh trên trong thư mục này.
Mong đợi hai test thành công. So sánh .old > button với getByRole('button',{name:'Save',exact:true}); selector cũ không tồn tại sau thiết kế lại. Bài tập: thêm wrapper và giữ locator ngữ nghĩa.
Khắc phục: xem lỗi assertion và cài thư viện trình duyệt nếu thiếu.
