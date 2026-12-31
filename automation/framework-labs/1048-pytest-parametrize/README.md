# Lesson 1048 — pytest: parameterized boundary tests with isolated fixtures

pytest: kiểm thử biên tham số hóa với fixture cô lập

## Project files / Tệp dự án

<!-- sample-project-files:start -->
- [`requirements.txt`](requirements.txt)
- [`test_lab.py`](test_lab.py)
<!-- sample-project-files:end -->

## English

**Prerequisites:** Python 3.12+, pip install -r requirements.txt. Each test invocation gets a fresh stock fixture.

**Run:** `python -m pytest -q`

**Expected and verification:** Six parameterized cases passed: valid 1 and 5, rejected 0, 6, 1.5 and boolean; invalid input preserves stock 5.

**Exercise and solution direction:** Add quantity 3 expected remaining 2 and string "2" rejected with stock unchanged.

**Troubleshooting:** Do not use shared mutable dictionaries or isinstance(quantity,int) when booleans are forbidden.

All examples use synthetic local fixtures and controlled inputs. No production system, credentials, paid model calls or live customer data.

## Tiếng Việt

**Điều kiện:** Python 3.12+, pip install -r requirements.txt. Mỗi lượt test có fixture stock mới.

**Chạy:** `python -m pytest -q`

**Kết quả mong đợi và xác minh:** Sáu ca tham số đạt: 1 và 5 hợp lệ; 0,6,1.5,boolean sai; đầu vào sai giữ stock 5.

**Bài tập và hướng giải:** Thêm quantity 3 kỳ vọng còn 2 và chuỗi "2" bị từ chối, stock không đổi.

**Khắc phục:** Không dùng dictionary mutable chung hoặc isinstance(quantity,int) khi cấm boolean.

Chỉ fixture giả lập cục bộ và dữ liệu kiểm soát; không dùng hệ thống thật, thông tin xác thực, model trả phí hay dữ liệu khách thật.
