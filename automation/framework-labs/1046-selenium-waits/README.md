# Lesson 1046 — Selenium WebDriver: explicit waits and dynamic UI assertions

Selenium WebDriver: explicit wait và assertion UI động

## Project files / Tệp dự án

<!-- sample-project-files:start -->
- [`requirements.txt`](requirements.txt)
- [`test_lab.py`](test_lab.py)
<!-- sample-project-files:end -->

## English

**Prerequisites:** Python 3.12+, pip install -r requirements.txt, compatible local Chrome/ChromeDriver. Selenium Manager may obtain a driver on a connected development machine.

**Run:** `python -m pytest -q`

**Expected and verification:** Expected one case waits for Catalog ready and checks exact text. One pytest case collected; local browser unavailable, no browser run claimed.

**Exercise and solution direction:** Change fixture final text to Loading forever and observe timeout, then restore; this is a local data URL only.

**Troubleshooting:** Use WebDriverWait with a meaningful condition, not fixed sleep; always quit in finally.

All examples use synthetic local fixtures and controlled inputs. No production system, credentials, paid model calls or live customer data.

## Tiếng Việt

**Điều kiện:** Python 3.12+, pip install -r requirements.txt, Chrome/ChromeDriver cục bộ tương thích. Selenium Manager có thể lấy driver trên máy phát triển có mạng.

**Chạy:** `python -m pytest -q`

**Kết quả mong đợi và xác minh:** Mong đợi một ca đợi Catalog ready và assert text đúng. Đã collect một pytest; thiếu browser cục bộ, chưa chạy browser.

**Bài tập và hướng giải:** Đổi text cuối thành Loading mãi và quan sát timeout, rồi khôi phục; chỉ data URL cục bộ.

**Khắc phục:** Dùng WebDriverWait với điều kiện có nghĩa, không sleep cố định; quit trong finally.

Chỉ fixture giả lập cục bộ và dữ liệu kiểm soát; không dùng hệ thống thật, thông tin xác thực, model trả phí hay dữ liệu khách thật.
