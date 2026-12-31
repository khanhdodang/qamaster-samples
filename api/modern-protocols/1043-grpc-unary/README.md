# Lesson 1043 — gRPC unary API contracts: status codes, protobuf and deadlines

Hợp đồng gRPC unary: status, protobuf và deadline

## Project files / Tệp dự án

<!-- sample-project-files:start -->
- [`inventory.proto`](inventory.proto)
- [`requirements.txt`](requirements.txt)
- [`test_lab.py`](test_lab.py)
<!-- sample-project-files:end -->

## English

**Prerequisites:** Node not required; Python 3.12+, create virtual environment, pip install -r requirements.txt; generate stubs: python -m grpc_tools.protoc -I. --python_out=. --grpc_python_out=. inventory.proto.

**Run:** `python -m pytest -q`

**Expected and verification:** Four local gRPC checks passed: exact inventory 3, INVALID_ARGUMENT, NOT_FOUND and DEADLINE_EXCEEDED.

**Exercise and solution direction:** Add an unknown SKU and assert NOT_FOUND. Increase request timeout only for a requirement-backed budget; the slow fixture must still respect its test deadline.

**Troubleshooting:** Assert gRPC status, not HTTP status; do not treat the deadline as proof of rollback. Use loopback, not production.

All examples use synthetic local fixtures and controlled inputs. No production system, credentials, paid model calls or live customer data.

## Tiếng Việt

**Điều kiện:** Python 3.12+, tạo venv, pip install -r requirements.txt; sinh stub bằng python -m grpc_tools.protoc -I. --python_out=. --grpc_python_out=. inventory.proto.

**Chạy:** `python -m pytest -q`

**Kết quả mong đợi và xác minh:** Bốn test gRPC cục bộ đạt: tồn kho đúng 3, INVALID_ARGUMENT, NOT_FOUND và DEADLINE_EXCEEDED.

**Bài tập và hướng giải:** Thêm SKU lạ, assert NOT_FOUND. Chỉ tăng timeout theo yêu cầu; fixture slow vẫn phải tuân deadline test.

**Khắc phục:** Assert status gRPC, không phải status HTTP; deadline không chứng minh rollback. Chỉ dùng loopback.

Chỉ fixture giả lập cục bộ và dữ liệu kiểm soát; không dùng hệ thống thật, thông tin xác thực, model trả phí hay dữ liệu khách thật.
