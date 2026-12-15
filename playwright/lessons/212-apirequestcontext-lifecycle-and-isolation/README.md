# Lesson 212 — APIRequestContext lifecycle and isolation

Execution unverified. Node.js 22+, npm. Run `npm ci` and `npx playwright test`. Synthetic local loopback server; no browser or external credentials required.

## English
Contexts have separate client state, but this demo server shares its in-memory data. Exercise: create independent server fixtures for data isolation.
Troubleshooting: ensure Node.js 22+ and loopback socket access.

## Tiếng Việt
Context có state phía client riêng, nhưng server demo chia sẻ dữ liệu trong bộ nhớ. Bài tập: tạo server fixture riêng để cô lập dữ liệu.
Khắc phục: kiểm tra Node.js 22+ và quyền socket loopback.
