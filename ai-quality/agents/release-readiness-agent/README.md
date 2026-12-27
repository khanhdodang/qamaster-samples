# Release readiness and approval agent / Agent đánh giá sẵn sàng phát hành và phê duyệt

Canonical lesson 842. Node.js 24+, no dependencies. Synthetic BookCart fixture, deterministic planning and mock tools, never a live model or third-party write. Keep the full checkout so ../runtime.ts resolves.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`agent.test.ts`](agent.test.ts) — Test / Kiểm thử.
- [`agent.ts`](agent.ts) — Source or reference / Mã hoặc tài liệu.
<!-- sample-project-files:end -->

## English

**Objective and input:** Inspect required evidence for the exact candidate build: smoke, regression, privacy and rollback. Missing, failing or contradictory evidence blocks the recommendation; unresolved critical defects also block. Approval records a synthetic report only, never deploys.

1. Inspect agent.ts (fixture and planner), ../runtime.ts (allowlist, retry/cost budget, audit, approval), and agent.test.ts. Predict the report.
2. Run `node agent.ts`. Expect approval-required, an empty records array, one read and two simulated cost units. Compare report: B2 has passing smoke and regression, stale B1 privacy and no rollback; both missing items and critical D1 block. Complete clean evidence can recommend review, never auto-release.
3. Run `node --test agent.test.ts`. Expect four passing tests, zero failures.
4. Copy the preview proposal SHA-256 and run `node agent.ts --approve <preview SHA-256>`. Replace the placeholder with your observed hash. Expect mock-recorded, exactly one in-memory record, two calls/four cost units; no deployment or persisted write. A changed report needs a new approval.
5. Exercise: Add B2 privacy/rollback and resolve D1. Preview the changed report; old approval hash must not record it. Add a new test and rerun; preserve the default fixture for reproducibility.

**Troubleshooting and limitations:** Node 24+, run from this folder in the pinned full repository. Treat invalid-input, blocked, and missing evidence as non-success; do not increase budgets just to pass. Use only synthetic data. A real integration needs independently validated tool schemas, access checks, secure approval identity and multirun/model evaluation; this lab provides none of those guarantees.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Kiểm tra bằng chứng bắt buộc đúng build ứng viên: smoke, regression, privacy và rollback. Thiếu, lỗi hoặc mâu thuẫn chặn khuyến nghị; defect nghiêm trọng chưa xử lý cũng chặn. Phê duyệt chỉ ghi report giả lập, không phát hành.

1. Đọc agent.ts (fixture và planner), ../runtime.ts (allowlist, giới hạn retry/chi phí, audit, phê duyệt), và agent.test.ts. Dự đoán report.
2. Chạy `node agent.ts`. Mong đợi approval-required, records rỗng, một lần đọc và hai đơn vị chi phí giả lập. So report: B2 smoke và regression đạt, privacy B1 cũ và thiếu rollback; hai mục thiếu cùng critical D1 chặn. Đủ bằng chứng sạch có thể khuyến nghị review, không tự phát hành.
3. Chạy `node --test agent.test.ts`. Mong đợi bốn test đạt, không lỗi.
4. Sao chép SHA-256 proposal xem trước rồi chạy `node agent.ts --approve <preview SHA-256>`. Thay placeholder bằng hash đã thấy. Mong đợi mock-recorded, đúng một bản ghi bộ nhớ, hai call/bốn đơn vị chi phí; không triển khai hay ghi bền vững. Report thay đổi cần phê duyệt mới.
5. Bài tập: Thêm privacy/rollback B2 và xử lý D1. Xem report mới; hash phê duyệt cũ không được ghi report này. Thêm test và chạy lại; giữ fixture mặc định để tái lập.

**Khắc phục và giới hạn:** Node 24+, chạy từ thư mục này trong toàn repo đã ghim. Coi invalid-input, blocked và thiếu bằng chứng là không thành công; không tăng budget chỉ để test đạt. Chỉ dùng dữ liệu giả lập. Tích hợp thật cần schema tool đã xác minh độc lập, kiểm soát quyền, định danh phê duyệt an toàn và đánh giá model/nhiều lượt; lab không bảo đảm các điều đó.
