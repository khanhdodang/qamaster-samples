# Local database verification labs 296–310 / Thực hành xác minh cơ sở dữ liệu

Python 3.11+ standard library (sqlite3, unittest; lesson 303 also uses an ephemeral loopback-only HTTP fixture with proxies disabled). No dependency install, credentials, production database, personal data or external endpoints. In this directory run `python3 -m unittest -v test_database_labs.py` for 15 tests. Run the single lesson using its ID, e.g. `python3 -m unittest -v -k 296 test_database_labs.py`; expected exit code 0 and OK. Do not use Python -O. All databases and artifacts are in-memory or within temporary directories that are cleaned up. Use a scratch copy for the exercises. SQLite semantics are deliberately scoped, not a claim about PostgreSQL, MySQL, SQL Server or production behavior.

Python 3.11+ dùng thư viện chuẩn (sqlite3, unittest; bài 303 thêm fixture HTTP cục bộ loopback cổng tạm, tắt proxy). Không cài phụ thuộc, thông tin xác thực, DB production, dữ liệu cá nhân hay endpoint ngoài. Trong thư mục này chạy `python3 -m unittest -v test_database_labs.py` cho 15 test. Chạy riêng theo ID, ví dụ `python3 -m unittest -v -k 296 test_database_labs.py`; kỳ vọng mã thoát 0 và OK. Không dùng Python -O. DB và tệp kết quả chỉ ở bộ nhớ hoặc thư mục tạm được dọn. Dùng bản sao để làm bài tập. Ngữ nghĩa SQLite có phạm vi rõ, không chứng minh PostgreSQL, MySQL, SQL Server hay production.

## 296 — Relational integrity and keys / Toàn vẹn quan hệ và khóa

Run / Chạy: `python3 -m unittest -v -k 296 test_database_labs.py`

Expected: O2 has no payment; O9 has no order. Duplicate and orphan inserts fail in the constrained table, while the staging exceptions remain available for review.

Kỳ vọng: O2 chưa có thanh toán; O9 không có đơn. Chèn trùng và chèn tham chiếu mồ côi thất bại ở bảng có ràng buộc; dữ liệu lỗi ở staging vẫn giữ để rà soát.

Exercise and solution: Change the trusted payment to O2 and assert the valid insert succeeds. Never delete staging exceptions automatically.

Bài tập và lời giải: Đổi khoản thanh toán hợp lệ thành O2 và kiểm tra chèn thành công. Không tự động xóa ngoại lệ staging.

Troubleshooting and scope: Confirm PRAGMA foreign_keys=ON for each connection. LEFT JOIN plus a NULL test finds missing links; INNER JOIN would hide them.

Khắc phục và phạm vi: Xác nhận PRAGMA foreign_keys=ON trên từng kết nối. LEFT JOIN kèm điều kiện NULL tìm liên kết thiếu; INNER JOIN sẽ che chúng.

## 297 — SQL selection and filtering for QA / Chọn và lọc SQL cho QA

Run / Chạy: `python3 -m unittest -v -k 297 test_database_labs.py`

Expected: run-A returns O1 pending 1200 and O2 paid 2200 in ID order; unknown run returns no rows.

Kỳ vọng: run-A trả O1 pending 1200, O2 paid 2200 theo thứ tự ID; run không tồn tại trả rỗng.

Exercise and solution: Query run-B and expect only O9; then return the predicate to run-A.

Bài tập và lời giải: Truy vấn run-B và kỳ vọng chỉ O9; sau đó khôi phục điều kiện run-A.

Troubleshooting and scope: Use parameter binding and explicit id,status,total. A missing WHERE or ORDER BY changes the evidence.

Khắc phục và phạm vi: Truyền tham số và ghi rõ id,status,total. Thiếu WHERE hoặc ORDER BY làm thay đổi bằng chứng.

## 298 — Joins for cross-entity verification / Phép nối xác minh liên thực thể

Run / Chạy: `python3 -m unittest -v -k 298 test_database_labs.py`

Expected: O2 has two payments and O3 zero; O1 has exactly one and pending O4 is excluded.

Kỳ vọng: O2 có hai khoản thanh toán, O3 không có; O1 đúng một và O4 pending bị loại.

Exercise and solution: Add a payment to O3 and expect only O2 to violate the single-payment policy.

Bài tập và lời giải: Thêm thanh toán cho O3 và kỳ vọng chỉ O2 vi phạm chính sách một lần thanh toán.

Troubleshooting and scope: COUNT(p.id) counts actual payment matches; COUNT(\*) on a LEFT JOIN can miscount a missing payment.

Khắc phục và phạm vi: COUNT(p.id) đếm khoản thanh toán khớp thực; COUNT(\*) trên LEFT JOIN có thể đếm nhầm khi thiếu thanh toán.

## 299 — Aggregate reconciliation / Đối soát tổng hợp

Run / Chạy: `python3 -m unittest -v -k 299 test_database_labs.py`

Expected: USD tolerance is one minor unit: O3's two-cent discrepancy fails; O2's one-cent difference is allowed; O1 expected total is 19.40.

Kỳ vọng: Ngưỡng USD một đơn vị nhỏ nhất: O3 lệch hai cent bị phát hiện, O2 lệch một cent được phép, O1 có tổng kỳ vọng 19,40.

Exercise and solution: Change the tolerance to zero and expect both O2 and O3 as exceptions.

Bài tập và lời giải: Đổi ngưỡng về 0 và kỳ vọng O2, O3 đều là ngoại lệ.

Troubleshooting and scope: SQLite uses integer minor units; Decimal is used in Python, not floating point or claims of SQL DECIMAL support.

Khắc phục và phạm vi: SQLite dùng số nguyên đơn vị nhỏ nhất; Python dùng Decimal, không dùng số thực hay tuyên bố hỗ trợ SQL DECIMAL.

## 300 — Transactions and atomic visibility / Giao dịch và trạng thái nguyên tử

Run / Chạy: `python3 -m unittest -v -k 300 test_database_labs.py`

Expected: Injected failure after reservation rolls back to stock 1, with no order row.

Kỳ vọng: Lỗi giả lập sau giữ hàng hoàn tác về tồn kho 1, không có hàng đơn.

Exercise and solution: Move the fault before the reservation and expect the same final invariant; remove it only in a scratch copy and add the order insert to test commit.

Bài tập và lời giải: Chuyển lỗi trước giữ hàng, kỳ vọng cùng điều kiện cuối; chỉ bỏ lỗi trong bản sao và thêm chèn đơn để kiểm thử commit.

Troubleshooting and scope: Do not catch a failure inside the transaction and accidentally commit. External side effects are not tested here.

Khắc phục và phạm vi: Không nuốt lỗi bên trong giao dịch khiến vô tình commit. Bài này không kiểm tác động bên ngoài.

## 301 — Isolation levels and concurrent updates / Cô lập và cập nhật đồng thời

Run / Chạy: `python3 -m unittest -v -k 301 test_database_labs.py`

Expected: Two real SQLite connections contend after a barrier; one conditional reservation succeeds, one fails, final stock zero and exactly one order.

Kỳ vọng: Hai kết nối SQLite thật tranh tài nguyên sau barrier; một giữ hàng thành công, một thất bại, tồn cuối 0 và đúng một đơn.

Exercise and solution: Change starting stock to two and assert both reservations succeed with final stock zero and two orders.

Bài tập và lời giải: Đổi tồn kho ban đầu thành hai và xác nhận cả hai giữ thành công, tồn cuối 0, hai đơn.

Troubleshooting and scope: SQLite BEGIN IMMEDIATE serializes writes; this is not evidence for every database isolation level. Check lock timeout if the barrier fails.

Khắc phục và phạm vi: SQLite BEGIN IMMEDIATE tuần tự hóa ghi; không chứng minh mọi mức cô lập DB. Kiểm timeout khóa nếu barrier lỗi.

## 302 — Migration compatibility / Tương thích migration

Run / Chạy: `python3 -m unittest -v -k 302 test_database_labs.py`

Expected: O1 NULL backfills to pending, O2 stays paid; NOT NULL and status CHECK reject invalid new rows.

Kỳ vọng: O1 NULL được bổ sung thành pending, O2 vẫn paid; NOT NULL và CHECK status từ chối hàng sai mới.

Exercise and solution: Add a valid pending row after migration and verify it is readable by the same SELECT.

Bài tập và lời giải: Thêm hàng pending hợp lệ sau migration và kiểm tra đọc được bằng cùng SELECT.

Troubleshooting and scope: Run against disposable data only. This forward migration does not claim rollback support or production migration compatibility.

Khắc phục và phạm vi: Chỉ chạy trên dữ liệu dùng một lần. Migration tiến này không chứng minh hỗ trợ rollback hay tương thích production.

## 303 — API to database verification / Xác minh API tới cơ sở dữ liệu

Run / Chạy: `python3 -m unittest -v -k 303 test_database_labs.py`

Expected: Local POST returns 201 and O-test; a separate read-only connection sees pending/1940 and rejects DELETE; fixture API DELETE returns 204 and row disappears.

Kỳ vọng: POST cục bộ trả 201 và O-test; kết nối chỉ đọc riêng thấy pending/1940, từ chối DELETE; API fixture DELETE trả 204 và hàng biến mất.

Exercise and solution: Change POST total to 2500 and assertion accordingly. The returned ID remains the read-only lookup key.

Bài tập và lời giải: Đổi total POST thành 2500 và điều chỉnh assertion. ID trả về vẫn là khóa tra cứu chỉ đọc.

Troubleshooting and scope: The fixture binds 127.0.0.1 on an ephemeral port and bypasses proxies; do not replace it with external endpoints or use DB write credentials for assertions.

Khắc phục và phạm vi: Fixture bind 127.0.0.1 cổng tạm, bỏ qua proxy; không thay bằng endpoint ngoài hay dùng quyền ghi DB để assert.

## 304 — Data reconciliation across orders and payments / Đối soát đơn hàng và thanh toán

Run / Chạy: `python3 -m unittest -v -k 304 test_database_labs.py`

Expected: O1 USD reconciles, O2 EUR has zero captured; its USD capture is a wrong-currency exception. Pending/reversed excluded.

Kỳ vọng: O1 USD khớp, O2 EUR chưa thu tiền; khoản USD của O2 là ngoại lệ sai tiền tệ. Loại pending/reversed.

Exercise and solution: Change O2 USD capture to EUR and verify reconciliation of O2 and no unmatched currency.

Bài tập và lời giải: Đổi khoản USD của O2 thành EUR, kiểm tra O2 khớp và không còn ngoại lệ tiền tệ.

Troubleshooting and scope: Filter captured status in the join so missing payments stay visible; do not sum across currencies.

Khắc phục và phạm vi: Lọc captured trong phép nối để thiếu thanh toán vẫn thấy; không cộng khác tiền tệ.

## 305 — ETL transformation verification / Xác minh biến đổi ETL

Run / Chạy: `python3 -m unittest -v -k 305 test_database_labs.py`

Expected: Three synthetic inputs produce two accepted and one rejected; lowercase/trim email and blank optional becomes SQL NULL.

Kỳ vọng: Ba đầu vào giả lập cho hai hợp lệ, một từ chối; email viết thường/bỏ khoảng trắng, trường tùy chọn rỗng thành SQL NULL.

Exercise and solution: Replace invalid C3 email with valid fixture; expect three accepted, no rejected.

Bài tập và lời giải: Đổi email C3 sai thành fixture hợp lệ; kỳ vọng ba chấp nhận, không từ chối.

Troubleshooting and scope: Compare counts and values, including NULL explicitly. Simplified email rule is not production validation.

Khắc phục và phạm vi: So cả số lượng và giá trị, gồm NULL rõ ràng. Quy tắc email đơn giản không phải xác thực production.

## 306 — Synthetic data and referential shape / Dữ liệu tổng hợp và quan hệ tham chiếu

Run / Chạy: `python3 -m unittest -v -k 306 test_database_labs.py`

Expected: Seed 42 produces four line items, no foreign-key findings, and totals equal quantity × price.

Kỳ vọng: Seed 42 sinh bốn dòng hàng, không lỗi khóa ngoại và tổng bằng số lượng × giá.

Exercise and solution: Change one order total by one minor unit; reconciliation query must show its ID.

Bài tập và lời giải: Đổi tổng một đơn lệch một đơn vị nhỏ nhất; truy vấn đối soát phải hiện ID đó.

Troubleshooting and scope: Keep the seed and relationship constraints. Synthetic rows are not real customer records.

Khắc phục và phạm vi: Giữ seed và ràng buộc quan hệ. Dữ liệu tổng hợp không phải hồ sơ khách thật.

## 307 — Masking and privacy controls / Che dữ liệu và kiểm soát riêng tư

Run / Chạy: `python3 -m unittest -v -k 307 test_database_labs.py`

Expected: Two synthetic email markers are absent from both generated export and log; masked outputs remain distinct.

Kỳ vọng: Hai dấu hiệu email giả lập không xuất hiện trong tệp export và log được tạo; giá trị che vẫn khác nhau.

Exercise and solution: Write an original marker to the scratch log; the scan must fail. Restore the safe output.

Bài tập và lời giải: Ghi dấu hiệu gốc vào log bản sao; kiểm tra phải thất bại. Khôi phục đầu ra an toàn.

Troubleshooting and scope: This checks generated fixture artifacts only, not irreversible anonymization or all production telemetry.

Khắc phục và phạm vi: Chỉ kiểm tệp kết quả giả lập đã tạo, không chứng minh ẩn danh không đảo ngược hay toàn bộ telemetry production.

## 308 — Parallel-safe data lifecycle / Vòng đời dữ liệu an toàn khi song song

Run / Chạy: `python3 -m unittest -v -k 308 test_database_labs.py`

Expected: R1/W1 removes A1 only, R1/W2 then A2; A3 in R2 survives despite identical name.

Kỳ vọng: R1/W1 chỉ xóa A1, R1/W2 sau đó xóa A2; A3 của R2 vẫn còn dù trùng tên.

Exercise and solution: Use an absent worker and expect zero deletions; never broaden cleanup by shared product name.

Bài tập và lời giải: Dùng worker không tồn tại, kỳ vọng xóa 0; không mở rộng dọn dẹp theo tên sản phẩm chung.

Troubleshooting and scope: Both run and worker identity must be bound. Fixture checks ownership-safe cleanup, not parallel throughput.

Khắc phục và phạm vi: Phải truyền cả ID run và worker. Fixture kiểm dọn theo quyền sở hữu, không đo thông lượng song song.

## 309 — Database performance-safe test queries / Truy vấn kiểm thử DB an toàn về hiệu năng

Run / Chạy: `python3 -m unittest -v -k 309 test_database_labs.py`

Expected: Indexed test_run_id uses SEARCH with ix_run, unfiltered query uses SCAN; twenty rows match R1; expired deadline interrupts then connection works again.

Kỳ vọng: test_run_id có chỉ mục dùng SEARCH với ix_run, không lọc dùng SCAN; R1 khớp 20 hàng; deadline hết hạn ngắt câu lệnh rồi kết nối dùng lại được.

Exercise and solution: Query an absent run and expect zero rows, still via the index.

Bài tập và lời giải: Truy vấn run không có, kỳ vọng 0 hàng nhưng vẫn qua chỉ mục.

Troubleshooting and scope: SQLite plan text and progress handler are engine-specific; this is 100 local rows, not a load test.

Khắc phục và phạm vi: Văn bản plan và progress handler riêng SQLite; chỉ 100 hàng cục bộ, không phải kiểm thử tải.

## 310 — Order and payment reconciliation capstone / Capstone đối soát đơn hàng và thanh toán

Run / Chạy: `python3 -m unittest -v -k 310 test_database_labs.py`

Expected: O1 duplicate captures total 1980 against 990; O2 pending 800 excluded; O3 refund nets to zero; inventory -1/0/0.

Kỳ vọng: O1 thu trùng tổng 1980 so với 990; O2 pending 800 bị loại; O3 hoàn tiền ròng bằng 0; tồn kho thay đổi -1/0/0.

Exercise and solution: Remove only the extra O1 capture in scratch fixtures; expect no duplicates and O1 net 990. Keep O2 pending and O3 refund exceptions visible.

Bài tập và lời giải: Chỉ bỏ khoản thu O1 dư trong fixture bản sao; kỳ vọng không trùng, O1 ròng 990. Giữ O2 pending và O3 hoàn tiền hiện rõ.

Troubleshooting and scope: Review exceptions and SQL evidence, not just totals. Integer minor units and fixed fictional status rules are not production accounting.

Khắc phục và phạm vi: Rà ngoại lệ và bằng chứng SQL, không chỉ tổng tiền. Đơn vị nguyên nhỏ nhất và quy tắc trạng thái giả lập không là kế toán production.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`test_database_labs.py`](test_database_labs.py) — Test / Kiểm thử.
<!-- sample-project-files:end -->
