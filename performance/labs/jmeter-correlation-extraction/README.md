# JMeter correlation extraction / Trích xuất tương quan trong JMeter

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

Node.js 22+. Synthetic data; model only, execution of the named load tool is not part of this lab.

A correlation extracts a dynamic value (for example a token) from one response and reuses it in the next request. Without it, a recorded value is replayed and the server rejects it.

1. Run `node --test model.test.mjs`.
2. Add a response body without the token and confirm `correlate` throws instead of sending an empty header.
3. Expected: four passing tests. The extraction logic is shown here; JMeter's JSON Extractor is configured in the GUI.

Synthetic bodies only. JMeter is not executed by this lab.

## Tiếng Việt

Node.js 22+. Dữ liệu giả lập; chỉ là mô hình, không chạy công cụ tải được nêu trong lab này.

Tương quan (correlation) trích một giá trị động, ví dụ token, từ một phản hồi rồi dùng lại ở yêu cầu sau. Nếu không có bước này, giá trị đã ghi lại sẽ bị gửi lại và máy chủ từ chối.

1. Chạy `node --test model.test.mjs`.
2. Thêm một nội dung phản hồi không có token và xác nhận `correlate` báo lỗi thay vì gửi header rỗng.
3. Kỳ vọng: bốn test đạt. Logic trích xuất được minh họa ở đây; JSON Extractor của JMeter được cấu hình trong giao diện.

Chỉ dùng nội dung giả lập. Lab này không chạy JMeter.
