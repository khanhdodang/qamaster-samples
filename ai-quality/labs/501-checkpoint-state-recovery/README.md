# 501 — Checkpointed agent state recovery

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`lab.test.mjs`](lab.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input.** Three synthetic read/draft/review steps; completed operations and execution version recorded.

**Setup.** Node.js 22 or later. From this folder, run:

```sh
node --test lab.test.mjs
```

No npm install, account, credentials, network response or model is required. The data and evaluator are in `lab.test.mjs`.

**Exercise.** Before reading the assertions, predict which inputs are accepted and which fail. Resume only matching version, skip committed step IDs, reject invalid/unknown completed step, avoid replay of saved effects. Change one fixture value to contradict the recorded expectation, rerun, and explain the failed assertion; restore the fixture and rerun. Record the case ID or input, expected/actual result and why the check matters. Separate observed results from assumptions.

**Reference solution and expected result.** Recovery executes only remaining two steps; stale checkpoint rejected; completed plan no-op. Memory fixture is not durable distributed recovery. Both regression tests should pass because they assert positive and deliberately adverse cases, not because every candidate output is accepted. Normal command exit code is 0. An unexpected failing assertion makes the test command exit nonzero.

## Tiếng Việt

**Mục tiêu và đầu vào.** Ba bước đọc/draft/review giả; ghi thao tác hoàn tất và phiên bản thực thi.

**Chuẩn bị.** Node.js 22 trở lên. Từ thư mục này chạy:

```sh
node --test lab.test.mjs
```

Không cần npm install, tài khoản, thông tin xác thực, mạng hay mô hình. Dữ liệu và bộ kiểm nằm trong `lab.test.mjs`.

**Bài tập.** Trước khi đọc assertion, dự đoán đầu vào nào được chấp nhận và đầu vào nào bị từ chối. Chỉ tiếp tục phiên bản khớp, bỏ qua mã bước đã commit, từ chối bước hoàn tất không hợp lệ/không biết, tránh lặp tác động đã lưu. Đổi một giá trị fixture để mâu thuẫn với kết quả đã ghi, chạy lại, giải thích assertion thất bại rồi hoàn nguyên và chạy lại. Ghi mã ca hoặc đầu vào, kết quả mong đợi/thực tế và ý nghĩa kiểm tra. Tách điều quan sát được khỏi giả định.

**Lời giải và kết quả mong đợi.** Phục hồi chỉ chạy hai bước còn lại; checkpoint cũ bị từ chối; kế hoạch xong không thao tác. Fixture bộ nhớ không phải phục hồi phân tán bền vững. Hai test hồi quy phải đạt vì xác nhận cả ca đúng và ca bất lợi có chủ đích, không phải mọi đầu ra ứng viên đều được chấp nhận. Mã thoát bình thường là 0; assertion thất bại ngoài dự kiến cho mã thoát khác 0.

**Giới hạn / limits.** All cases are synthetic, offline, deterministic teaching fixtures; passing is not evidence of live AI quality, deployment or production safety. Use a reviewed, representative dataset and authorization before any real evaluation. Mọi ca đều là fixture giáo dục giả lập, offline và xác định; test đạt không chứng minh chất lượng AI thật, triển khai hoặc an toàn production. Cần bộ dữ liệu đại diện đã rà soát và phạm vi được phép trước khi đánh giá thật.
