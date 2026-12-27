# Requirement coverage gap agent / Agent phát hiện khoảng trống bao phủ

Canonical lesson 814. Node.js 24+, no dependencies. Synthetic BookCart fixture, deterministic planning and mock tools, never a live model or third-party write. Keep the full checkout so ../runtime.ts resolves.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`agent.test.ts`](agent.test.ts) — Test / Kiểm thử.
- [`agent.ts`](agent.ts) — Source or reference / Mã hoặc tài liệu.
<!-- sample-project-files:end -->

## English

**Objective and input:** Calculate requirement coverage from explicit links to executed test evidence. Separate missing links, unexecuted links, failing evidence and passing coverage. A linked test is not necessarily a passing test.

1. Inspect agent.ts (fixture and planner), ../runtime.ts (allowlist, retry/cost budget, audit, approval), and agent.test.ts. Predict the report.
2. Run `node agent.ts`. Expect approval-required, an empty records array, one read and two simulated cost units. Compare report: R1 passes, R2 linked but pending, R3 missing, R4 has both pass and fail so failing. A test referencing an unknown requirement invalidates the input.
3. Run `node --test agent.test.ts`. Expect four passing tests, zero failures.
4. Copy the preview proposal SHA-256 and run `node agent.ts --approve <preview SHA-256>`. Replace the placeholder with your observed hash. Expect mock-recorded, exactly one in-memory record, two calls/four cost units; no deployment or persisted write. A changed report needs a new approval.
5. Exercise: Change the R2 result from pending to pass; verify only R2 moves to passing. Add a new test and rerun; preserve the default fixture for reproducibility.

**Troubleshooting and limitations:** Node 24+, run from this folder in the pinned full repository. Treat invalid-input, blocked, and missing evidence as non-success; do not increase budgets just to pass. Use only synthetic data. A real integration needs independently validated tool schemas, access checks, secure approval identity and multirun/model evaluation; this lab provides none of those guarantees.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Tính bao phủ yêu cầu từ liên kết rõ đến bằng chứng chạy test. Tách thiếu liên kết, liên kết chưa chạy, lỗi và đạt. Test được liên kết chưa chắc đã đạt.

1. Đọc agent.ts (fixture và planner), ../runtime.ts (allowlist, giới hạn retry/chi phí, audit, phê duyệt), và agent.test.ts. Dự đoán report.
2. Chạy `node agent.ts`. Mong đợi approval-required, records rỗng, một lần đọc và hai đơn vị chi phí giả lập. So report: R1 đạt, R2 liên kết nhưng pending, R3 thiếu, R4 có cả đạt và lỗi nên failing. Test tham chiếu yêu cầu không biết làm đầu vào sai.
3. Chạy `node --test agent.test.ts`. Mong đợi bốn test đạt, không lỗi.
4. Sao chép SHA-256 proposal xem trước rồi chạy `node agent.ts --approve <preview SHA-256>`. Thay placeholder bằng hash đã thấy. Mong đợi mock-recorded, đúng một bản ghi bộ nhớ, hai call/bốn đơn vị chi phí; không triển khai hay ghi bền vững. Report thay đổi cần phê duyệt mới.
5. Bài tập: Đổi kết quả R2 từ pending sang pass; xác minh chỉ R2 chuyển sang passing. Thêm test và chạy lại; giữ fixture mặc định để tái lập.

**Khắc phục và giới hạn:** Node 24+, chạy từ thư mục này trong toàn repo đã ghim. Coi invalid-input, blocked và thiếu bằng chứng là không thành công; không tăng budget chỉ để test đạt. Chỉ dùng dữ liệu giả lập. Tích hợp thật cần schema tool đã xác minh độc lập, kiểm soát quyền, định danh phê duyệt an toàn và đánh giá model/nhiều lượt; lab không bảo đảm các điều đó.
