# Lesson 1045 — Server-sent events: event IDs, resume cursors and streaming evidence

Server-sent events: ID sự kiện, cursor tiếp tục và bằng chứng luồng

## Project files / Tệp dự án

<!-- sample-project-files:start -->
- [`lab.test.mjs`](lab.test.mjs)
<!-- sample-project-files:end -->

## English

**Prerequisites:** Node.js 22+, standard library and fetch. No npm install.

**Run:** `node --test lab.test.mjs`

**Expected and verification:** Two local HTTP tests passed: IDs 1,2,3, resume from 2 returns only 3; unknown cursor 409 and final cursor empty.

**Exercise and solution direction:** Resume from 1 and predict 2,3; assert exact IDs and data, not event count alone.

**Troubleshooting:** Finite fixture parser supports its simple LF/CRLF frames; not a full EventSource parser or live reconnect.

All examples use synthetic local fixtures and controlled inputs. No production system, credentials, paid model calls or live customer data.

## Tiếng Việt

**Điều kiện:** Node.js 22+, thư viện chuẩn và fetch; không cần npm install.

**Chạy:** `node --test lab.test.mjs`

**Kết quả mong đợi và xác minh:** Hai test HTTP cục bộ đạt: ID 1,2,3, resume từ 2 chỉ trả 3; cursor lạ 409 và cursor cuối rỗng.

**Bài tập và hướng giải:** Resume từ 1, dự đoán 2,3; assert ID/dữ liệu chính xác, không chỉ số lượng.

**Khắc phục:** Parser fixture hữu hạn chỉ hỗ trợ frame LF/CRLF đơn giản; không phải EventSource đầy đủ hay reconnect thật.

Chỉ fixture giả lập cục bộ và dữ liệu kiểm soát; không dùng hệ thống thật, thông tin xác thực, model trả phí hay dữ liệu khách thật.
