# Programming for QA — TypeScript labs

Node.js 24+; no installation, credentials, external server or network needed. Run from this directory: `node 871.ts` (replace the number with a lecture ID through 888). A failed assertion produces a nonzero exit code. The fixtures describe fictional checkout contracts, not a live BookCart API.

Git exercise: from a local Git checkout, use `git diff --name-only HEAD~1 HEAD` to obtain your own change list and replace the synthetic fixture in 872.ts. Do not assume a changed path alone establishes coverage.

## Labs

- 871: CLI arguments and exit codes / Đối số CLI và mã thoát
- 872: Git change evidence / Bằng chứng thay đổi Git
- 873: Runtime narrowing of unknown JSON / Thu hẹp kiểu JSON unknown lúc chạy
- 874: Discriminated result types / Kiểu kết quả phân biệt
- 875: Data-driven boundary tests / Kiểm thử biên hướng dữ liệu
- 876: Immutable fixture builders / Bộ tạo fixture bất biến
- 877: Collection comparison and ordering / So sánh tập hợp và thứ tự
- 878: Async promise sequencing / Thứ tự thực thi Promise bất đồng bộ
- 879: Bounded retries and transient errors / Retry giới hạn và lỗi tạm thời
- 880: Error classification and cleanup / Phân loại lỗi và dọn dẹp
- 881: Dependency injection and clocks / Tiêm phụ thuộc và đồng hồ
- 882: OOP with injectable clients / OOP với client có thể tiêm
- 883: Strategy pattern for validation / Mẫu Strategy để xác thực
- 884: Pure functions and monetary oracles / Hàm thuần và oracle tiền tệ
- 885: Redacted structured diagnostics / Chẩn đoán có cấu trúc đã che dữ liệu
- 886: Debugging reproducible failures / Gỡ lỗi lỗi có thể tái hiện
- 887: Contract checks and negative evidence / Kiểm tra hợp đồng và bằng chứng âm
- 888: TypeScript checkout capstone / Dự án tổng kết checkout TypeScript

## Capstone 888 — Stateful checkout contract / Hợp đồng checkout có trạng thái

![Checkout decision flow](888-capstone.svg)

### English

Run `node 888.ts` (expected PASS 888) and `node --test 888-capstone.test.ts` (seven tests). Node 24+, no dependencies, no real payments. The fictional contract accepts integer quantities 1–99 at 199 cents each. Invalid input returns 422 before payment; declined payment returns 402 and writes no order; a new approved key returns 201 with one immutable order; a repeated successful key and same quantity returns 200 with the original order; changing quantity under that key returns 409. Declined keys can be retried, an explicit assumption of this fixture.

The model injects a synchronous authorizer and clock, and tests exact money, status, payment call count and order count. Each case gets its own store; do not share fixture state unintentionally.

Beginner exercise: add quantity 2 to the valid cases. Solution: 398 cents, 201, one order. Mutation exercise: change `quantity > 99` to `quantity > 100` in a copy; the invalid input test must fail for 100. Restore and rerun.
Intermediate: simulate decline then approval using a counter; solution: authorize returns false on call one and true on call two; expect zero orders after 402 and one after 201. Do not assert status alone.
Advanced: replay the same approved key with changed quantity; solution: expect 409, one order and exactly one authorization. Use different keys for separate purchases. Check original order ID and timestamp on same-payload replay.

Limitations: an in-memory synchronous Map is not durable or multi-process safe. Real systems require transactional uniqueness, canonical payload fingerprint and reconciliation with the payment provider. This fixture demonstrates observable contracts, not guarantees about real payment systems. If a test passes unexpectedly, mutate the rule and check exit status; if it fails nondeterministically, isolate fixtures and clock inputs before retrying.

### Tiếng Việt

Chạy `node 888.ts` (mong đợi PASS 888) và `node --test 888-capstone.test.ts` (bảy test). Node 24+, không phụ thuộc, không thanh toán thật. Hợp đồng giả lập nhận số lượng nguyên 1–99, giá 199 cent mỗi cuốn. Đầu vào sai trả 422 trước thanh toán; từ chối trả 402 không ghi đơn; khóa mới được duyệt trả 201 với một đơn bất biến; lặp khóa đã thành công và cùng số lượng trả 200 với đơn cũ; đổi số lượng dưới khóa đó trả 409. Khóa bị từ chối có thể thử lại, là giả định rõ ràng của fixture.

Mô hình tiêm hàm duyệt đồng bộ và đồng hồ, test tiền chính xác, trạng thái, số lần duyệt và số đơn. Mỗi case có kho riêng; không vô tình chia sẻ trạng thái.

Cơ bản: thêm số lượng 2 vào các ca hợp lệ. Lời giải: 398 cent, 201, một đơn. Bài mutation: đổi `quantity > 99` thành `quantity > 100` trong bản sao; test đầu vào sai phải lỗi ở 100. Khôi phục và chạy lại.
Trung cấp: mô phỏng từ chối rồi duyệt bằng bộ đếm; lời giải: hàm authorize trả false ở lần một và true ở lần hai; kỳ vọng không đơn sau 402 và một đơn sau 201. Không chỉ assert trạng thái.
Nâng cao: lặp khóa đã duyệt với số lượng thay đổi; lời giải: kỳ vọng 409, một đơn và đúng một lần duyệt. Dùng khóa khác cho lượt mua riêng. Kiểm tra mã đơn và timestamp gốc khi lặp cùng payload.

Giới hạn: Map đồng bộ trong bộ nhớ không bền vững hay an toàn đa tiến trình. Hệ thống thật cần tính duy nhất giao dịch, fingerprint payload chuẩn hóa và đối soát nhà cung cấp thanh toán. Fixture minh họa hợp đồng quan sát được, không bảo đảm hệ thống thanh toán thật. Nếu test đạt bất ngờ, thay đổi quy tắc và kiểm tra mã thoát; nếu lỗi không ổn định, cô lập fixture và đồng hồ trước khi retry.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`871.ts`](871.ts) — Source or reference / Mã hoặc tài liệu.
- [`872.ts`](872.ts) — Source or reference / Mã hoặc tài liệu.
- [`873.ts`](873.ts) — Source or reference / Mã hoặc tài liệu.
- [`874.ts`](874.ts) — Source or reference / Mã hoặc tài liệu.
- [`875.ts`](875.ts) — Source or reference / Mã hoặc tài liệu.
- [`876.ts`](876.ts) — Source or reference / Mã hoặc tài liệu.
- [`877.ts`](877.ts) — Source or reference / Mã hoặc tài liệu.
- [`878.ts`](878.ts) — Source or reference / Mã hoặc tài liệu.
- [`879.ts`](879.ts) — Source or reference / Mã hoặc tài liệu.
- [`880.ts`](880.ts) — Source or reference / Mã hoặc tài liệu.
- [`881.ts`](881.ts) — Source or reference / Mã hoặc tài liệu.
- [`882.ts`](882.ts) — Source or reference / Mã hoặc tài liệu.
- [`883.ts`](883.ts) — Source or reference / Mã hoặc tài liệu.
- [`884.ts`](884.ts) — Source or reference / Mã hoặc tài liệu.
- [`885.ts`](885.ts) — Source or reference / Mã hoặc tài liệu.
- [`886.ts`](886.ts) — Source or reference / Mã hoặc tài liệu.
- [`887.ts`](887.ts) — Source or reference / Mã hoặc tài liệu.
- [`888-capstone.svg`](888-capstone.svg) — Fixture or asset / Fixture hoặc tài nguyên.
- [`888-capstone.test.ts`](888-capstone.test.ts) — Test / Kiểm thử.
- [`888.ts`](888.ts) — Source or reference / Mã hoặc tài liệu.
- [`package.json`](package.json) — Configuration / Cấu hình.
<!-- sample-project-files:end -->
