# Architecture service-split capstone / Capstone tách dịch vụ theo rủi ro

![Synthetic service seams](service-map.svg)

## Start here / Bắt đầu

Node.js 22+, standard library, no install, credentials, network, production data or actual microservices. From this directory:

```sh
node --test architecture.test.mjs
node report.mjs
```

Expected 12 passing tests and a JSON worked report (illustrative evidence, not test runs on real deployments). Individual commands below select the corresponding existing lecture. Copy the sample to a scratch directory to perform changes; restore the baseline after each exercise.

Node.js 22+, thư viện chuẩn, không cài đặt, thông tin xác thực, mạng, dữ liệu production hay microservice thật. Chạy hai lệnh trên trong thư mục mẫu. Kỳ vọng 12 test đạt và báo cáo JSON có lời giải (bằng chứng minh họa, không phải đo triển khai thật). Lệnh riêng bên dưới chọn bài hiện có. Sao chép sang thư mục thử nghiệm để chỉnh, khôi phục baseline sau mỗi bài.

| Lecture / Bài | Command / Lệnh                                              | Expected / Kỳ vọng |
| ------------- | ----------------------------------------------------------- | ------------------ |
| 238           | `node --test --test-name-pattern=238 architecture.test.mjs` | 1 pass / đạt       |
| 239           | `node --test --test-name-pattern=239 architecture.test.mjs` | 3 pass / đạt       |
| 245           | `node --test --test-name-pattern=245 architecture.test.mjs` | 1 pass / đạt       |
| 250           | `node --test --test-name-pattern=250 architecture.test.mjs` | 3 pass / đạt       |
| 295           | `node --test --test-name-pattern=295 architecture.test.mjs` | 4 pass / đạt       |

## Scenario and worked architecture decision / Tình huống và quyết định kiến trúc có lời giải

BookNest splits a monolith into orders, payments and shipping services. Inventory and asynchronous notifications add failure boundaries. Two QA weeks (10 estimated QA-days at 480 minutes/day) precede release; payment integrity has highest cost of failure. Choose a risk-based portfolio, not duplicated browser-only checks. Write owner and residual-risk evidence, never infer success from plans.

BookNest tách monolith thành orders, payments, shipping. Tồn kho và thông báo bất đồng bộ bổ sung ranh giới lỗi. Có hai tuần QA (10 ngày QA ước tính × 480 phút/ngày) trước phát hành; toàn vẹn thanh toán có chi phí lỗi cao nhất. Chọn danh mục kiểm theo rủi ro, không lặp kiểm qua trình duyệt. Ghi owner và bằng chứng rủi ro còn lại; không suy ra thành công từ kế hoạch.

| ADR field / Trường ADR              | Worked decision / Quyết định tham khảo                                                                                                                                                                                                                   |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Context / Bối cảnh                  | Customer payment, reservation and shipping seams; limited capacity / Ranh giới thanh toán, giữ hàng, giao hàng; năng lực hữu hạn                                                                                                                         |
| Alternatives / Lựa chọn             | Browser-only vs risk-layered portfolio / Chỉ browser so với danh mục nhiều tầng theo rủi ro                                                                                                                                                              |
| Decision / Quyết định               | Deep unit and contract checks on payment, owned contracts at every seam, targeted happy/recovery E2E / Unit và contract sâu cho thanh toán, contract có owner ở mỗi ranh giới, E2E happy/recovery có chọn lọc                                            |
| Consequences / Hệ quả               | Faster isolated feedback; still need real integration and deployed observability / Phản hồi cô lập nhanh; vẫn cần tích hợp thật và quan sát triển khai                                                                                                   |
| Budget / Ngân sách                  | Select 10 QA-days: payment rules/retry 3, payment contract 2, shipping contract 1, inventory contract/retry 1, checkout happy/recovery 2, shipping smoke 1; defer label-format matrix 2 days / Chọn 10 ngày như trên; hoãn ma trận định dạng nhãn 2 ngày |
| Residual risk / Rủi ro tồn dư       | Untested label variations; explicit owner, mitigation and expiry required before acceptance, not automatic approval / Biến thể nhãn chưa kiểm; phải có owner, giảm thiểu và hạn trước chấp nhận, không tự phê duyệt                                      |
| Revisit trigger / Điều kiện xem lại | Changed payment contract, duplicate-charge defect, expired exception, actual runtime estimate miss / Hợp đồng thanh toán đổi, lỗi thu trùng, ngoại lệ hết hạn, ước lượng thời gian sai thực tế                                                           |

## 238 — Risk ranking / Xếp hạng rủi ro

Risk scores use ordinal impact × likelihood × difficulty of detection (1–5, 5 hardest to detect), not probabilities. Source example: double charge 5×3×4=60; lost inventory 4×3×3=36; delayed email 2×2×2=8. Ownership and assumptions remain explicit. Exercise: change the email likelihood to 5; score becomes 20, still below inventory. Invalid 0 or a missing owner must fail.

Điểm rủi ro dùng tác động × khả năng xảy ra × độ khó phát hiện theo thang thứ bậc 1–5 (5 khó nhất), không phải xác suất. Ví dụ gốc: thu trùng 60, mất tồn 36, email trễ 8. Luôn ghi owner và giả định. Bài tập: tăng khả năng email lên 5; điểm thành 20, vẫn dưới tồn kho. Giá trị 0 sai hoặc thiếu owner phải thất bại.

## 239 — Portfolio and seams / Danh mục test và ranh giới

Review fixture.mjs. Every edge declares a risk and owner; contract check must cover that exact seam, risk and owner. Critical risks have nonvisual evidence. A single E2E cannot replace seam contracts. Two-week worked plan spends exactly 4,800 estimated minutes on six activities and defers label-format detail. Exercise: change payment contract owner to web; missing edge reports orders-payments. Remove auth test; auth-scope is uncovered. Change budget to 4,320; identify additional deferred tasks, do not silently drop risk.

Xem fixture.mjs. Mỗi cạnh khai báo risk/owner; contract phải đúng ranh giới, risk và owner. Risk critical có bằng chứng không chỉ visual. Một E2E không thay contract từng cạnh. Kế hoạch hai tuần dùng đúng 4.800 phút ước tính cho sáu việc, hoãn chi tiết định dạng nhãn. Bài tập: đổi owner payment contract thành web; kết quả thiếu orders-payments. Bỏ auth test; auth-scope chưa bao phủ. Giảm budget xuống 4.320; nêu việc hoãn thêm, không âm thầm bỏ risk.

## 245 — Release window / Cửa sổ phát hành

Given the changed payment service and shared authentication, prioritize payment retry 12m, auth 10m, then payment contract 8m. Exactly 30 minutes. Checkout recovery dependency is not ready; footer visual and other checks do not fit. This is a documented priority order with budget, not an optimizer. Exercise: set budget 20m; record chosen/deferred and explain which mandatory evidence is now missing. Solution: payment-retry consumes 12m, auth does not fit, payment-contract fits 8m, so auth is deferred and release cannot automatically proceed.

Với payment đổi mã và xác thực dùng chung, ưu tiên retry payment 12 phút, auth 10, contract payment 8, đủ 30. Dependency checkout recovery chưa sẵn sàng; footer visual và các kiểm khác không đủ thời gian. Đây là thứ tự ưu tiên kèm budget, không phải bộ tối ưu. Bài tập: budget 20 phút; ghi việc chọn/hoãn và giải thích bằng chứng bắt buộc thiếu. Lời giải: retry 12 phút, auth không vừa, contract 8 vừa; auth hoãn nên không tự phát hành.

## 250 — Quality gate and exception / Cổng chất lượng và ngoại lệ

97/100 passing alone does not authorize release. An idempotency gate blocked for payment remains HOLD even with rollback ready. This exercise explicitly makes critical gates non-waivable. Noncritical risk requires an approved exception from the named decision owner, reason, mitigation, expiry strictly after the fixed review time. A pass without evidence is a gap. Exercise: remove footer visual evidence, add accepted risk with proper owner and date; recommendation can pass if every other gate and rollback evidence pass. Change expiry to review time; HOLD. Do not automatically execute any release or rollback.

97/100 đạt không tự cho phép release. Gate idempotency payment bị chặn vẫn HOLD dù rollback sẵn sàng. Bài này quy định gate critical không được miễn. Risk không critical cần ngoại lệ được owner quyết định phê duyệt, lý do, giảm thiểu và hạn sau thời điểm rà cố định. Pass thiếu bằng chứng là khoảng trống. Bài tập: bỏ evidence footer visual, thêm ngoại lệ đúng owner/ngày; đề xuất đạt nếu mọi gate khác và rollback đạt. Đổi hạn bằng thời điểm rà; HOLD. Không tự chạy release hay rollback.

## 295 — Distributed order model / Mô hình đơn phân tán

Start with one inventory unit. Duplicate same key payment capture returns same charge, delayed or inverted inventory event converges to one shipping intent, duplicate event does not reserve twice. Conflicting key or event identity is rejected. Notification outage retries three times then records dead-letter and trace; order and money remain intact. On explicitly declared deadline with a missing dependency, compensation refunds captured payment once or releases reserved inventory once and blocks late shipment. This is an in-memory state model, not actual broker, database, timeout timing, concurrent transaction, money transfer or external provider evidence.

Bắt đầu một đơn vị tồn. Thu tiền trùng cùng key trả cùng charge; sự kiện tồn trễ hoặc đảo thứ tự hội tụ về một yêu cầu giao; event trùng không giữ hai lần. Key/event ID xung đột bị từ chối. Thông báo lỗi retry ba lần rồi ghi dead-letter và trace; đơn và tiền không đổi. Khi deadline được khai báo rõ mà thiếu dependency, bù trừ hoàn khoản thu đúng một lần hoặc giải phóng tồn đúng một lần và chặn giao trễ. Đây là mô hình bộ nhớ, không phải bằng chứng broker, DB, thời gian timeout, giao dịch đồng thời, chuyển tiền hay provider ngoài thực.

Exercise: modify notification retry max to two and expect exactly two attempts then dead-letter, no duplicate charge/ship. For paid-only order, call cancellation twice and verify precisely one refund and no shipment; preserve trace. Inspect report JSON. If any assertion fails, check idempotency identity and state transition before changing expectations.

Bài tập: giảm retry thông báo tối đa hai và kỳ vọng đúng hai lần rồi dead-letter, không thu/giao trùng. Với đơn chỉ đã thu tiền, gọi hủy hai lần và kiểm đúng một refund, không giao; giữ trace. Xem JSON report. Nếu assertion sai, kiểm định danh idempotency và chuyển trạng thái trước khi sửa kỳ vọng.

## Troubleshooting / Khắc phục

- Run the command in this directory with Node 22+; use the exact lesson ID filter.
- Inspect priority, budget and readiness separately from pass/fail evidence. Do not change observations to force a green decision.
- Test fixture and model are deterministic and synthetic. A passing local model cannot replace real service, contract, security, integration, load, or resilience verification.
- Chạy đúng thư mục với Node 22+; lọc đúng ID bài.
- Kiểm thứ tự, budget và readiness riêng bằng chứng pass/fail. Không đổi observations để ép xanh.
- Fixture/mô hình xác định và giả lập. Mô hình local đạt không thay kiểm chứng service, contract, bảo mật, tích hợp, tải hoặc độ bền thật.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`architecture.mjs`](architecture.mjs) — Source or reference / Mã hoặc tài liệu.
- [`architecture.test.mjs`](architecture.test.mjs) — Test / Kiểm thử.
- [`fixture.mjs`](fixture.mjs) — Source or reference / Mã hoặc tài liệu.
- [`report.mjs`](report.mjs) — Source or reference / Mã hoặc tài liệu.
- [`service-map.svg`](service-map.svg) — Fixture or asset / Fixture hoặc tài nguyên.
<!-- sample-project-files:end -->
