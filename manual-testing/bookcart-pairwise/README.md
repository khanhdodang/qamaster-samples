# Lesson 15 — BookCart pairwise test design / Thiết kế kiểm thử pairwise

![Pair coverage matrix](coverage.svg)

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`coverage.svg`](coverage.svg) — Fixture or asset / Fixture hoặc tài nguyên.
- [`pairwise.mjs`](pairwise.mjs) — Source or reference / Mã hoặc tài liệu.
- [`pairwise.test.mjs`](pairwise.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objectives:** construct a covering array; independently verify every feasible pair; distinguish pair coverage from full combinations. Prerequisite: basic test case design and Node.js 22+.

Scenario: the synthetic BookCart checkout supports Chromium/Firefox, Card/Wallet and EN/VI. All eight combinations should yield a confirmation for an in-stock cart with approved payment. Instead of eight cases, choose four: Chromium/Card/EN, Chromium/Wallet/VI, Firefox/Card/VI, Firefox/Wallet/EN. This covers twelve pair obligations: four browser/payment, four browser/locale, four payment/locale.

1. Run `node --test pairwise.test.mjs`. Expected six passes; no dependencies, network or browser.
2. Open pairwise.mjs; combinations enumerates the Cartesian product and filters infeasible rows. audit derives required pairs from _all_ feasible rows, compares covered pairs and detects invalid/duplicate rows. greedy selects the row with greatest uncovered pair gain; it is deterministic, not guaranteed minimal for arbitrary larger models.
3. Beginner exercise: remove the final worked row. Predict missing pairs before running. **Solution:** Firefox/Wallet, Firefox/EN and Wallet/EN; 9 of 12 pairs remain.
4. Intermediate: assume Firefox/Wallet is unsupported; use `const allowed = r => !(r.browser === 'Firefox' && r.payment === 'Wallet')`. **Solution:** six feasible combinations, eleven feasible pairs; call greedy(factors, allowed) and audit(factors, selected, allowed). An invalid row fails even if all feasible pairs appear.
5. Advanced: suppose failures occur only for Firefox/Wallet/VI. **Solution:** all pairs are already covered but this particular triple is absent. Add that risk-selected row and record expected confirmation. Pairwise coverage cannot prove every triple or product behavior.

```js
import { factors, worked, audit } from './pairwise.mjs';
console.log(audit(factors, worked));
// { complete: true, required: 12, covered: 12, missing: [], invalid: [], duplicates: [] }
```

Troubleshooting: never build the expected pair universe from selected rows, which hides omissions. Confirm constraints with product owners rather than forbidding inconvenient combinations. Enumeration is exponential; use specialized covering-array algorithms for large dimensions. This is a design oracle, not browser execution; run the resulting cases with approved BookCart fixtures and record observed results separately.

Knowledge check: four green checkout tests have all pairs, but there is a known browser/payment/locale triple defect. Is release safe? No: add the exact triple and test the real UI; the coverage metric cannot prove three-way behavior. Increasing retries or adding duplicate rows does not address this gap.

## Tiếng Việt

**Mục tiêu:** tạo mảng phủ; xác minh độc lập mọi cặp khả thi; phân biệt độ phủ cặp và tổ hợp đầy đủ. Tiền đề: thiết kế test case cơ bản và Node.js 22+.

Tình huống: checkout BookCart giả lập hỗ trợ Chromium/Firefox, Card/Wallet và EN/VI. Cả tám tổ hợp phải có xác nhận khi giỏ còn hàng và thanh toán được duyệt. Thay vì tám case, chọn bốn: Chromium/Card/EN, Chromium/Wallet/VI, Firefox/Card/VI, Firefox/Wallet/EN. Phủ mười hai nghĩa vụ cặp: bốn browser/payment, bốn browser/locale, bốn payment/locale.

1. Chạy `node --test pairwise.test.mjs`. Mong đợi sáu test đạt; không cần thư viện, mạng hay trình duyệt.
2. Mở pairwise.mjs; combinations liệt kê tích Descartes và lọc dòng không khả thi. audit suy ra cặp cần thiết từ _mọi_ dòng khả thi, đối chiếu cặp phủ và phát hiện dòng sai/trùng. greedy chọn dòng có nhiều cặp chưa phủ nhất; xác định nhưng không bảo đảm tối thiểu cho mô hình lớn bất kỳ.
3. Bài cơ bản: bỏ dòng worked cuối. Dự đoán cặp thiếu trước khi chạy. **Lời giải:** Firefox/Wallet, Firefox/EN và Wallet/EN; còn 9/12 cặp.
4. Trung cấp: giả sử Firefox/Wallet không hỗ trợ; dùng `const allowed = r => !(r.browser === 'Firefox' && r.payment === 'Wallet')`. **Lời giải:** sáu tổ hợp khả thi, mười một cặp khả thi; gọi greedy(factors, allowed) và audit(factors, selected, allowed). Dòng không hợp lệ làm thất bại dù đủ cặp khả thi.
5. Nâng cao: giả sử lỗi chỉ xuất hiện với Firefox/Wallet/VI. **Lời giải:** mọi cặp đã phủ nhưng bộ ba này thiếu. Thêm dòng chọn theo rủi ro và ghi kết quả xác nhận mong đợi. Pairwise không chứng minh mọi bộ ba hay hành vi sản phẩm.

```js
import { factors, worked, audit } from './pairwise.mjs';
console.log(audit(factors, worked));
// { complete: true, required: 12, covered: 12, missing: [], invalid: [], duplicates: [] }
```

Khắc phục: không lấy tập cặp kỳ vọng từ các dòng đã chọn vì sẽ che thiếu sót. Xác nhận ràng buộc với product owner thay vì cấm tổ hợp khó. Liệt kê tăng theo hàm mũ; dùng thuật toán mảng phủ chuyên dụng với nhiều chiều. Đây là oracle thiết kế, không phải thực thi trình duyệt; chạy các case trên fixture BookCart được phép và ghi kết quả quan sát riêng.

Kiểm tra kiến thức: bốn test checkout xanh có đủ cặp nhưng đã biết lỗi bộ ba browser/payment/locale. An toàn phát hành chưa? Chưa: thêm chính xác bộ ba và kiểm tra UI thật; số liệu độ phủ không chứng minh tương tác ba chiều. Tăng retry hoặc thêm dòng trùng không giải quyết lỗ hổng.
