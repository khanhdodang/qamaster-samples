# JMeter health smoke / Smoke kiểm thử JMeter

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`check_jtl.py`](check_jtl.py) — Source or reference / Mã hoặc tài liệu.
- [`health.jmx`](health.jmx) — Fixture or asset / Fixture hoặc tài nguyên.
- [`test_gate.py`](test_gate.py) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Prerequisites:** Node 22+ for the existing local demo, a supported Apache JMeter distribution with its compatible Java runtime, and Python 3 for the CSV gate. Install using the official tool instructions and confirm `jmeter --version` before running. Do not target real services.

1. From this folder, start the existing fixture in a separate terminal: `node ../local-demo-server/server.mjs`. Confirm `curl http://127.0.0.1:3000/health` responds with HTTP 200 and {"status":"ready"}.
2. Open health.jmx in JMeter GUI for inspection, not load execution. Two threads, 2-second ramp, three loops each; fixed loopback GET /health with 2-second timeouts, no redirects. The JSR223 assertion checks both HTTP 200 and parsed JSON status, so an HTTP 200 business failure is rejected.
3. Close GUI and run `jmeter -n -t health.jmx -l health.jtl`. Use a fresh results filename each run (do not append to earlier runs). In another step run `python3 check_jtl.py health.jtl`. This gate requires exactly six successful health samples. JMeter process success alone does not establish assertion success.
4. Inspect JTL result columns label, responseCode, success and elapsed (ms). Never infer server capacity or SLO from six smoke requests. Stop the demo after practice.
5. Exercise: change the expected ready status in the assertion to deliberately fail; run with a new JTL file, confirm checker exit 1, restore, rerun. Restore both code and fixture.

**Expected:** six successful samples and checker exit 0; deliberately failed or incomplete samples cause exit 1. If port 3000 is busy, identify the local process or free the port; if JTL format is not CSV with column headers, enable CSV/field names in JMeter settings. Missing JMeter or Java prevents this runtime test. Run `python3 -m unittest -v test_gate.py` for deterministic gate/XML checks. These tests do not execute JMeter.

## Tiếng Việt

**Điều kiện:** Node 22+ cho demo cục bộ, bản Apache JMeter được hỗ trợ với Java tương thích, Python 3 cho cổng CSV. Cài theo hướng dẫn chính thức, xác nhận `jmeter --version`. Không nhắm dịch vụ thật.

1. Từ thư mục này mở terminal khác: `node ../local-demo-server/server.mjs`. Kiểm tra `curl http://127.0.0.1:3000/health` trả HTTP 200 và {"status":"ready"}.
2. Mở health.jmx trong GUI để xem, không chạy tải. Hai thread, ramp 2 giây, mỗi thread ba vòng; GET /health loopback, timeout 2 giây, không redirect. Assertion JSR223 kiểm HTTP 200 và status JSON nên HTTP 200 nhưng nghiệp vụ sai vẫn thất bại.
3. Đóng GUI, chạy `jmeter -n -t health.jmx -l health.jtl`. Dùng tên tệp mới mỗi lần, không nối kết quả cũ. Chạy `python3 check_jtl.py health.jtl`. Gate yêu cầu đúng sáu mẫu health đạt. Mã thoát JMeter thành công không chứng minh mọi assertion đạt.
4. Đọc cột label, responseCode, success, elapsed (ms). Không suy ra công suất hay SLO từ sáu request smoke. Dừng demo sau thực hành.
5. Bài tập: đổi status ready kỳ vọng để cố ý lỗi; chạy với JTL mới, xác nhận checker exit 1, khôi phục và chạy lại.

**Kỳ vọng:** sáu mẫu đạt, checker exit 0; mẫu lỗi hoặc thiếu cho exit 1. Nếu cổng 3000 bận, xác định tiến trình cục bộ hoặc giải phóng cổng; nếu JTL không CSV có tiêu đề, bật CSV/field names. Thiếu JMeter hoặc Java chặn chạy thật. Chạy `python3 -m unittest -v test_gate.py` kiểm tra gate/XML xác định. Các test này không thực thi JMeter.
