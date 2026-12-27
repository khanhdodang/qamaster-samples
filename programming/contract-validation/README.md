# Contract validation in Python and Java / Kiểm tra hợp đồng bằng Python và Java

Optional track exercise for #71. Compare the same synthetic receipt invariant in both languages; no new canonical lesson ID is assigned. Prerequisites: functions, collections, assertions, terminal; Python 3.10+ or JDK 17+ (standard library only).

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`java/`](java/) — Project files / Tệp liên quan.
- [`python/`](python/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->

## English

Objective: design a domain oracle that rejects incorrect totals and malformed line items. Amounts are integer minor units, not floating point.

1. From this directory run `cd python && python -m unittest -v`. Expect three passing tests (including four quantity subcases).
2. Return to this directory; run `cd java && javac Receipt.java ReceiptTest.java && java ReceiptTest`. Expect six PASS lines.
3. Trace the example: 2 × 150 + 1 × 75 = 375. A declared 376 must fail; duplicate IDs are rejected even if the total matches.
4. Exercise: add a free item with quantity 1 and unit 0; the total remains 375. Worked solution: append an item with a distinct ID and these values, assert valid for total 375 and invalid for 376.
5. Compare type boundaries: Python's bool is an int subclass, so the explicit type check rejects it; Java's long parameters enforce integral inputs at compile time. Java additionally uses checked arithmetic to detect overflow. Python integers have arbitrary precision; its supported domain is not capped to Java long in this example.
   Checkpoint: explain why a valid JSON payload can still violate a business invariant.
   Troubleshooting: ensure the runtime is on PATH; run in the correct language subdirectory; Java compilation emits .class files locally. This is a synthetic oracle, not a billing implementation.

## Tiếng Việt

Bài tập track tùy chọn #71. So sánh cùng bất biến biên lai giả lập trong hai ngôn ngữ; chưa cấp ID bài học chính thức. Tiên quyết: hàm, collection, assertion, terminal; Python 3.10+ hoặc JDK 17+ (chỉ thư viện chuẩn).
Mục tiêu: thiết kế oracle nghiệp vụ từ chối tổng tiền sai và dòng dữ liệu không hợp lệ. Số tiền dùng đơn vị tiền nhỏ nhất dạng số nguyên.

1. Từ thư mục này chạy `cd python && python -m unittest -v`. Mong đợi ba test pass (gồm bốn subcase số lượng).
2. Quay lại thư mục này; chạy `cd java && javac Receipt.java ReceiptTest.java && java ReceiptTest`. Mong đợi sáu dòng PASS.
3. Theo dõi ví dụ: 2 × 150 + 1 × 75 = 375. Tổng khai báo 376 phải fail; ID trùng bị từ chối kể cả tổng đúng.
4. Bài tập: thêm mục miễn phí số lượng 1, đơn giá 0; tổng vẫn 375. Lời giải: thêm mục ID khác với giá trị đó, assert hợp lệ khi tổng 375 và không hợp lệ với 376.
5. So sánh biên kiểu dữ liệu: bool trong Python kế thừa int nên kiểm tra kiểu tường minh từ chối bool; long của Java ép số nguyên lúc compile. Java kiểm tra tràn số; Python dùng số nguyên độ chính xác tùy ý, ví dụ này không giới hạn theo Java long.
   Checkpoint: giải thích vì sao JSON hợp lệ vẫn có thể vi phạm bất biến nghiệp vụ.
   Khắc phục: kiểm tra runtime trong PATH, chạy đúng thư mục ngôn ngữ; Java tạo file .class cục bộ. Đây là oracle giả lập, không phải hệ thống thanh toán.
