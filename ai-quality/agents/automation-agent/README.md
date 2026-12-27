# API automation evidence agent / Agent bằng chứng tự động hóa API

Canonical lesson 816. Node.js 24+, no dependencies. Synthetic BookCart fixture, deterministic planning and mock tools, never a live model or third-party write. Keep the full checkout so ../runtime.ts resolves.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`agent.test.ts`](agent.test.ts) — Test / Kiểm thử.
- [`agent.ts`](agent.ts) — Source or reference / Mã hoặc tài liệu.
<!-- sample-project-files:end -->

## English

**Objective and input:** An offline mocked BookCart GET response is checked against a declared status and integer-quantity contract. Generate a reviewable assertion plan and evaluate it on the fixture. No external API requests or arbitrary generated code are executed.

1. Inspect agent.ts (fixture and planner), ../runtime.ts (allowlist, retry/cost budget, audit, approval), and agent.test.ts. Predict the report.
2. Run `node agent.ts`. Expect approval-required, an empty records array, one read and two simulated cost units. Compare report: Status 200 and quantity 2 pass. Wrong status or non-integer quantity fail independently; a production target is rejected before evaluation. Generated assertions are data, not executable arbitrary code.
3. Run `node --test agent.test.ts`. Expect four passing tests, zero failures.
4. Copy the preview proposal SHA-256 and run `node agent.ts --approve <preview SHA-256>`. Replace the placeholder with your observed hash. Expect mock-recorded, exactly one in-memory record, two calls/four cost units; no deployment or persisted write. A changed report needs a new approval.
5. Exercise: Set returned quantity to -1 and status to 500; verify two failing checks and explain why the agent must not change expectations. Add a new test and rerun; preserve the default fixture for reproducibility.

**Troubleshooting and limitations:** Node 24+, run from this folder in the pinned full repository. Treat invalid-input, blocked, and missing evidence as non-success; do not increase budgets just to pass. Use only synthetic data. A real integration needs independently validated tool schemas, access checks, secure approval identity and multirun/model evaluation; this lab provides none of those guarantees.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Phản hồi GET BookCart mock ngoại tuyến được kiểm tra với status và hợp đồng số lượng nguyên. Tạo kế hoạch assertion có thể review và đánh giá trên fixture. Không gửi request ngoài hay chạy code tùy ý.

1. Đọc agent.ts (fixture và planner), ../runtime.ts (allowlist, giới hạn retry/chi phí, audit, phê duyệt), và agent.test.ts. Dự đoán report.
2. Chạy `node agent.ts`. Mong đợi approval-required, records rỗng, một lần đọc và hai đơn vị chi phí giả lập. So report: Status 200 và quantity 2 đạt. Status sai hoặc quantity không nguyên lỗi riêng; đích production bị từ chối trước đánh giá. Assertion sinh ra là dữ liệu, không phải code tùy ý.
3. Chạy `node --test agent.test.ts`. Mong đợi bốn test đạt, không lỗi.
4. Sao chép SHA-256 proposal xem trước rồi chạy `node agent.ts --approve <preview SHA-256>`. Thay placeholder bằng hash đã thấy. Mong đợi mock-recorded, đúng một bản ghi bộ nhớ, hai call/bốn đơn vị chi phí; không triển khai hay ghi bền vững. Report thay đổi cần phê duyệt mới.
5. Bài tập: Đặt quantity trả về -1 và status 500; xác minh hai kiểm tra lỗi và giải thích vì sao agent không được đổi kỳ vọng. Thêm test và chạy lại; giữ fixture mặc định để tái lập.

**Khắc phục và giới hạn:** Node 24+, chạy từ thư mục này trong toàn repo đã ghim. Coi invalid-input, blocked và thiếu bằng chứng là không thành công; không tăng budget chỉ để test đạt. Chỉ dùng dữ liệu giả lập. Tích hợp thật cần schema tool đã xác minh độc lập, kiểm soát quyền, định danh phê duyệt an toàn và đánh giá model/nhiều lượt; lab không bảo đảm các điều đó.
