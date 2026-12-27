# 327 — Versioned golden cases

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`lab.test.mjs`](lab.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input.** Fictional shipping questions include answerable and unknown cases, source paragraph and two reviewer labels.

**Setup.** Node.js 22 or later. From this folder, run:

```sh
node --test lab.test.mjs
```

No npm install, account, credentials, network response or model is required. The data and evaluator are in `lab.test.mjs`.

**Exercise.** Before reading the assertions, predict which inputs are accepted and which fail. Require stable IDs, policy version, two agreeing reviewer labels and a source only for answerable cases. Reject unresolved disagreement or duplicate ID. Change one fixture value to contradict the recorded expectation, rerun, and explain the failed assertion; restore the fixture and rerun. Record the case ID or input, expected/actual result and why the check matters. Separate observed results from assumptions.

**Reference solution and expected result.** Two cases accepted; changing policy version, provenance, duplicate IDs or labels fails. This is a dataset admission check, not evaluation execution. Both regression tests should pass because they assert positive and deliberately adverse cases, not because every candidate output is accepted. Normal command exit code is 0. An unexpected failing assertion makes the test command exit nonzero.

## Tiếng Việt

**Mục tiêu và đầu vào.** Câu hỏi giao hàng giả lập gồm ca trả lời được và ca thiếu dữ kiện, đoạn nguồn và hai nhãn chấm.

**Chuẩn bị.** Node.js 22 trở lên. Từ thư mục này chạy:

```sh
node --test lab.test.mjs
```

Không cần npm install, tài khoản, thông tin xác thực, mạng hay mô hình. Dữ liệu và bộ kiểm nằm trong `lab.test.mjs`.

**Bài tập.** Trước khi đọc assertion, dự đoán đầu vào nào được chấp nhận và đầu vào nào bị từ chối. Yêu cầu mã ổn định, phiên bản chính sách, hai người chấm đồng thuận và nguồn chỉ khi có thể trả lời. Từ chối bất đồng chưa giải quyết hoặc mã trùng. Đổi một giá trị fixture để mâu thuẫn với kết quả đã ghi, chạy lại, giải thích assertion thất bại rồi hoàn nguyên và chạy lại. Ghi mã ca hoặc đầu vào, kết quả mong đợi/thực tế và ý nghĩa kiểm tra. Tách điều quan sát được khỏi giả định.

**Lời giải và kết quả mong đợi.** Hai ca được chấp nhận; đổi phiên bản, nguồn gốc, mã trùng hoặc nhãn sẽ trượt. Đây là kiểm tra đầu vào bộ dữ liệu, không phải chạy đánh giá. Hai test hồi quy phải đạt vì xác nhận cả ca đúng và ca bất lợi có chủ đích, không phải mọi đầu ra ứng viên đều được chấp nhận. Mã thoát bình thường là 0; assertion thất bại ngoài dự kiến cho mã thoát khác 0.

**Giới hạn / limits.** All cases are synthetic, offline, deterministic teaching fixtures; passing is not evidence of live AI quality, deployment or production safety. Use a reviewed, representative dataset and authorization before any real evaluation. Mọi ca đều là fixture giáo dục giả lập, offline và xác định; test đạt không chứng minh chất lượng AI thật, triển khai hoặc an toàn production. Cần bộ dữ liệu đại diện đã rà soát và phạm vi được phép trước khi đánh giá thật.
