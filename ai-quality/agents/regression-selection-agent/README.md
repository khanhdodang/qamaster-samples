# Regression impact selection agent / Agent chọn hồi quy theo tác động

Canonical lesson 838. Node.js 24+, no dependencies. Synthetic BookCart fixture, deterministic planning and mock tools, never a live model or third-party write. Keep the full checkout so ../runtime.ts resolves.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`agent.test.ts`](agent.test.ts) — Test / Kiểm thử.
- [`agent.ts`](agent.ts) — Source or reference / Mã hoặc tài liệu.
<!-- sample-project-files:end -->

## English

**Objective and input:** Given component dependency edges and test ownership, propagate changed components to their dependents, then select affected tests plus mandatory smoke tests. Reject unknown changed components and invalid references.

1. Inspect agent.ts (fixture and planner), ../runtime.ts (allowlist, retry/cost budget, audit, approval), and agent.test.ts. Predict the report.
2. Run `node agent.ts`. Expect approval-required, an empty records array, one read and two simulated cost units. Compare report: Changing catalog impacts cart and checkout transitively. T1/T2/T3 and mandatory login smoke T4 are selected. Dependency cycles terminate using a visited set.
3. Run `node --test agent.test.ts`. Expect four passing tests, zero failures.
4. Copy the preview proposal SHA-256 and run `node agent.ts --approve <preview SHA-256>`. Replace the placeholder with your observed hash. Expect mock-recorded, exactly one in-memory record, two calls/four cost units; no deployment or persisted write. A changed report needs a new approval.
5. Exercise: Change only checkout; confirm catalog/cart tests are not selected unless mandatory. Explain residual risk from missing dependency data. Add a new test and rerun; preserve the default fixture for reproducibility.

**Troubleshooting and limitations:** Node 24+, run from this folder in the pinned full repository. Treat invalid-input, blocked, and missing evidence as non-success; do not increase budgets just to pass. Use only synthetic data. A real integration needs independently validated tool schemas, access checks, secure approval identity and multirun/model evaluation; this lab provides none of those guarantees.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Với cạnh phụ thuộc component và quyền sở hữu test, lan thay đổi đến component phụ thuộc rồi chọn test bị tác động cộng smoke bắt buộc. Từ chối component thay đổi không biết và tham chiếu sai.

1. Đọc agent.ts (fixture và planner), ../runtime.ts (allowlist, giới hạn retry/chi phí, audit, phê duyệt), và agent.test.ts. Dự đoán report.
2. Chạy `node agent.ts`. Mong đợi approval-required, records rỗng, một lần đọc và hai đơn vị chi phí giả lập. So report: Đổi catalog tác động cart và checkout bắc cầu. T1/T2/T3 và smoke login T4 bắt buộc được chọn. Chu trình phụ thuộc kết thúc nhờ tập đã thăm.
3. Chạy `node --test agent.test.ts`. Mong đợi bốn test đạt, không lỗi.
4. Sao chép SHA-256 proposal xem trước rồi chạy `node agent.ts --approve <preview SHA-256>`. Thay placeholder bằng hash đã thấy. Mong đợi mock-recorded, đúng một bản ghi bộ nhớ, hai call/bốn đơn vị chi phí; không triển khai hay ghi bền vững. Report thay đổi cần phê duyệt mới.
5. Bài tập: Chỉ đổi checkout; xác nhận test catalog/cart không được chọn trừ smoke bắt buộc. Giải thích rủi ro nếu thiếu dữ liệu phụ thuộc. Thêm test và chạy lại; giữ fixture mặc định để tái lập.

**Khắc phục và giới hạn:** Node 24+, chạy từ thư mục này trong toàn repo đã ghim. Coi invalid-input, blocked và thiếu bằng chứng là không thành công; không tăng budget chỉ để test đạt. Chỉ dùng dữ liệu giả lập. Tích hợp thật cần schema tool đã xác minh độc lập, kiểm soát quyền, định danh phê duyệt an toàn và đánh giá model/nhiều lượt; lab không bảo đảm các điều đó.
