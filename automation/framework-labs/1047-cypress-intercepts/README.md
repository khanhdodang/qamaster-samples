# Lesson 1047 — Cypress: network aliases and retrying DOM assertions

Cypress: alias mạng và assertion DOM thử lại

## Project files / Tệp dự án

<!-- sample-project-files:start -->
- [`cypress.config.cjs`](cypress.config.cjs)
- [`cypress/e2e/catalog.cy.js`](cypress/e2e/catalog.cy.js)
- [`package-lock.json`](package-lock.json)
- [`package.json`](package.json)
- [`server.cjs`](server.cjs)
<!-- sample-project-files:end -->

## English

**Prerequisites:** Node.js 22+ and Cypress system prerequisites. npm ci; npm run serve in one terminal, npm test in another. Server listens only on 127.0.0.1:4177.

**Run:** `npm test`

**Expected and verification:** Expected two browser cases: 200 renders Demo catalog, 503 renders Unavailable. Syntax checks and lockfile creation passed; Cypress browser execution pending.

**Exercise and solution direction:** Add a changed successful payload and verify its exact status text; do not insert cy.wait with arbitrary milliseconds.

**Troubleshooting:** Install intercept before click, wait on alias and use retryable DOM assertion. Separate stubbed UI from real API evidence.

All examples use synthetic local fixtures and controlled inputs. No production system, credentials, paid model calls or live customer data.

## Tiếng Việt

**Điều kiện:** Node.js 22+ và dependency hệ thống Cypress. npm ci; npm run serve ở terminal thứ nhất, npm test ở terminal thứ hai. Server chỉ nghe 127.0.0.1:4177.

**Chạy:** `npm test`

**Kết quả mong đợi và xác minh:** Mong đợi hai ca browser: 200 hiện Demo catalog, 503 hiện Unavailable. Đã kiểm cú pháp, tạo lockfile; chưa chạy Cypress browser.

**Bài tập và hướng giải:** Thêm payload thành công tên khác và kiểm text status chính xác; không thêm cy.wait mili-giây tùy tiện.

**Khắc phục:** Cài intercept trước bấm, đợi alias và assertion DOM thử lại. Tách UI stub với bằng chứng API thật.

Chỉ fixture giả lập cục bộ và dữ liệu kiểm soát; không dùng hệ thống thật, thông tin xác thực, model trả phí hay dữ liệu khách thật.
