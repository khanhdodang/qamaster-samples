# Locust shopping smoke / Smoke mua sắm với Locust

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`checks.py`](checks.py) — Source or reference / Mã hoặc tài liệu.
- [`locustfile.py`](locustfile.py) — Source or reference / Mã hoặc tài liệu.
- [`test_checks.py`](test_checks.py) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

Prerequisites: Python 3 with a supported Locust release installed in an isolated virtual environment, and Node 22+ for the local fixture. Use the official installation guide; record the actual `locust --version`. No third-party target is allowed.

1. Start `node ../local-demo-server/server.mjs` in a second terminal. Check /health and /products at http://127.0.0.1:3000. Fixture: one ready status, three product records with IDs 1, 2, 3.
2. Review locustfile.py. HttpUser provides an HTTP session; wait_time applies 1–2 seconds between tasks. Health weight 1 and products weight 3 model an approximate 25% / 75% repeated-task mix, not a guaranteed exact request distribution in a short run. catch_response marks invalid payloads as failed even if status is 200. Redirects are disabled and only the loopback host is allowed.
3. Run `locust -f locustfile.py --headless -u 2 -r 1 -t 10s --exit-code-on-error 1`. Inspect Name, request count, failures, response times and RPS. A 10-second, two-user run is functional smoke, not capacity evidence.
4. Exercise: change expected product count to four in checks.py or change the readiness oracle. Rerun; the affected task fails once sampled. Restore and rerun. Validate task count in the report; if a task was never selected, extend the small local run or exercise the pure assertion directly instead of claiming coverage.
5. Run `python3 -m unittest -v test_checks.py` to verify success, malformed and duplicate data cases without installing Locust.

Expected: no failures on the healthy fixture, exit 0; failed requests lead to exit 1. Counts and latency vary. If connection fails, check demo startup/port, then Locust installation. Stop the demo after practice. Pure checks/static syntax alone do not prove native Locust execution.

## Tiếng Việt

Điều kiện: Python 3 với Locust được hỗ trợ trong virtual environment cô lập; Node 22+ cho fixture cục bộ. Cài theo hướng dẫn chính thức; ghi `locust --version` thực tế. Không nhắm hệ thống bên thứ ba.

1. Chạy `node ../local-demo-server/server.mjs` ở terminal khác. Kiểm tra /health và /products tại http://127.0.0.1:3000. Fixture: trạng thái ready, ba sản phẩm ID 1, 2, 3.
2. Review locustfile.py. HttpUser cung cấp phiên HTTP; wait_time nghỉ 1–2 giây giữa task. Trọng số health 1, products 3 mô phỏng tỷ lệ khoảng 25%/75%, không bảo đảm phân bố chính xác lần chạy ngắn. catch_response đánh dấu payload sai là lỗi dù HTTP 200. Tắt redirect và chỉ cho host loopback.
3. Chạy `locust -f locustfile.py --headless -u 2 -r 1 -t 10s --exit-code-on-error 1`. Xem Name, số request, lỗi, độ trễ và RPS. Chạy 10 giây hai user chỉ smoke chức năng, không chứng minh công suất.
4. Bài tập: đổi số sản phẩm kỳ vọng thành bốn trong checks.py hoặc đổi oracle ready. Chạy lại; task tương ứng lỗi khi được chọn. Khôi phục rồi chạy lại. Kiểm số task trong báo cáo; nếu chưa được chọn, kéo dài nhẹ lần chạy cục bộ hoặc kiểm trực tiếp assertion, không tuyên bố đã phủ.
5. Chạy `python3 -m unittest -v test_checks.py` kiểm tra đạt, dữ liệu sai và trùng mà không cần Locust.

Kỳ vọng: fixture đúng không lỗi, exit 0; request lỗi dẫn exit 1. Số lượng và độ trễ thay đổi. Nếu không kết nối, kiểm tra demo/cổng rồi cài đặt Locust. Dừng demo sau thực hành. Kiểm tra thuần và cú pháp chưa chứng minh chạy Locust thật.
