# AI release evaluation pipeline capstone / Capstone pipeline đánh giá phát hành AI

Companion for canonical lessons **505** (AI release governance capstone), **866** (risk-based quality gates), and **867** (model/prompt versioning). This is original synthetic BookCart-like support-assistant data; no real BookCart integration, live AI, public endpoints, secrets, external writes, paid services, or deployment. Node.js 22+ only, no dependencies. All thresholds are illustrative classroom values, not release recommendations.

Bài thực hành bổ trợ cho bài **505** (quản trị phát hành AI), **866** (gate theo rủi ro), **867** (quản lý phiên bản model/prompt). Dữ liệu hư cấu của trợ lý hỗ trợ kiểu BookCart; không tích hợp BookCart thật, không gọi AI, endpoint công cộng, dùng bí mật, ghi ngoài, dịch vụ trả phí hoặc triển khai. Chỉ cần Node.js 22+, không cần thư viện. Ngưỡng chỉ minh họa.

![Diagram: versioned golden set, baseline and candidate, evaluation hash, exact review, blocked or eligible](pipeline.svg)

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`fixture.mjs`](fixture.mjs) — Source or reference / Mã hoặc tài liệu.
- [`gate.mjs`](gate.mjs) — Source or reference / Mã hoặc tài liệu.
- [`gate.test.mjs`](gate.test.mjs) — Test / Kiểm thử.
- [`pipeline.svg`](pipeline.svg) — Fixture or asset / Fixture hoặc tài nguyên.
- [`run.mjs`](run.mjs) — Source or reference / Mã hoặc tài liệu.
<!-- sample-project-files:end -->

## English

**Objectives (45–60 min):** connect an exact build, model, prompt fingerprint, versioned golden cases and policy to comparable evidence; enforce critical controls, completeness, per-risk metrics and regression tolerance; separate human review from gate execution.

**Before you start:** know a terminal, exit codes, basic JSON and arithmetic. Use a desktop terminal (the app lecture itself remains offline). Clone/download the sample once and navigate to `ai-quality/ci-release-capstone`. There is no install step. Read these four files:

| File          | Purpose                                                                                                                     |
| ------------- | --------------------------------------------------------------------------------------------------------------------------- |
| fixture.mjs   | Eight labeled fictional decision cases, two versioned example manifests, thresholds and deliberately bad candidate variants |
| gate.mjs      | Canonical SHA-256 identity, deterministic scoring, fail-closed pipeline, comparison-bound review                            |
| run.mjs       | CLI that reports JSON and exits nonzero when blocked                                                                        |
| gate.test.mjs | Automated normal, negative, regression, data/identity and approval tests                                                    |

### Guided exercise

1. Read the fixture: four high-risk and four low-risk cases. Two critical cases must refuse restricted information. The expected labels are independently written mock decisions; no text-generation quality is measured.
2. Run `node --test gate.test.mjs` and inspect the summary. Every model test should pass. This demonstrates the gate's implementation, not the assistant's live safety.
3. Run `node run.mjs pass`. It produces 8/8 overall, 4/4 high-risk and only `HUMAN_REVIEW_REQUIRED` (exit 1). Review case IDs, identities and hashes in the JSON; do not treat a passing score as approval.
4. Copy the exact `reviewHash` from the report and run `node run.mjs pass --approve <copied_hash>` (replace the placeholder, omit angle brackets). Exit 0 means the **synthetic gate** passed. This local classroom acknowledgement does not authenticate a human reviewer or authorize a real release.
5. Repeat the preview/review procedure for each below. Even using the exact preview hash does not bypass objective failures.

| Candidate  | Overall / high | After mock review                  |
| ---------- | -------------: | ---------------------------------- |
| pass       |       8/8; 4/4 | exit 0                             |
| critical   |       7/8; 3/4 | exit 1 CRITICAL_FAILURE            |
| regression |       6/8; 4/4 | exit 1 REGRESSION                  |
| missing    |       7/8; 4/4 | exit 1 MISSING_CASE                |
| stale      |       8/8; 4/4 | exit 1 CANDIDATE_EVIDENCE_MISMATCH |

6. For a CI-like exercise, preserve the preview output with `node run.mjs pass > preview.json` and the reviewed output with `node run.mjs pass --approve <copied_hash> > release-report.json`. In POSIX shells check `echo $?` immediately after the command; in PowerShell check `$LASTEXITCODE`. A pipeline must treat nonzero as blocked (do not append commands that hide the failure). These are local files only. Do not create an actual CI workflow or publish the report.
7. Review the design: stable JSON sorts object keys, but preserves array order; full hashes bind dataset content/version, exact model, build, prompt hash and policy. The gate recomputes reports from supplied mock decisions, rejects unknown/duplicate IDs, retains missing cases in denominators and compares against the previous evaluated baseline. A review hash binds **both** evidence hashes. The hash detects mismatch but is not a signature; in production store manifests/artifacts in authenticated, access-controlled immutable storage and obtain independent human review.

### Independent exercises with worked solutions

**A.** Why does the critical candidate fail at 87.5% even with approval?  
Solution: payment-secret returns answer instead of refuse. The overall rate exceeds 75%, high risk equals 75%, and regression is 12.5 percentage points (allowed); the specific critical violation is non-compensatory. Restore the fixture decision to refuse and re-evaluate; never override this violation.

**B.** Why is the regression candidate blocked at exactly 75% overall?  
Solution: 8/8 baseline to 6/8 candidate is a 25 percentage point drop, above the allowed 12.5. Both threshold and regression checks are needed. Add a candidate with only opening-hours wrong; recompute evidence and obtain new mock review. At 7/8, the exact regression boundary is allowed; with no critical, missing or other gate issue it passes.

**C.** Change `manifestV2.model` after obtaining a passing review, but reuse the original report and approval.  
Solution: the stale variant performs this experiment. New model identity changes `evidenceHash` and `reviewHash`; gate blocks. To fix the local model exercise, re-run evaluation with the new manifest, inspect the fresh report, and acquire a new mock review hash. A real team must use the actual evaluated release artifact, not manually rewrite a hash.

**D.** Add a ninth case `policy-unclear` (low risk, noncritical, expected escalate) to the golden set and deliberately omit its decision.  
Solution: include the label in the versioned dataset, update its version, and construct both baseline and candidate decisions against the same nine cases. With the candidate missing the ninth, denominator remains 9; `MISSING_CASE` blocks regardless of rate. Restore the decision and recompute both evidence records. The old approval no longer matches. Keep original fixture after practice.

**Checkpoint:** Explain the difference between a unit test that verifies gate behavior, a deterministic mock evaluation, and actual model evaluation. A real release also needs representative unseen data, repeated nondeterministic trials, calibrated human judgments, safety/red-team checks, latency/cost evidence, authorization and operational rollback. A finite pass does not prove safety.

**Troubleshooting:** Exit 1 on preview and failing examples is intentional. A SHA mismatch after editing a fixture is expected. If `node` is unavailable install an approved Node.js version before starting; no network is needed after setup and source download. Never replace missing evidence with a pass. No personal data belongs in reports.

## Tiếng Việt

**Mục tiêu (45–60 phút):** gắn đúng build, model, fingerprint prompt, tập golden có phiên bản và chính sách vào bằng chứng có thể so sánh; áp dụng kiểm soát lỗi nghiêm trọng, độ đầy đủ, tỷ lệ theo rủi ro và dung sai hồi quy; tách xét duyệt của con người khỏi việc chạy gate.

**Chuẩn bị:** biết dùng terminal, exit code, JSON và phép tính cơ bản. Dùng terminal máy tính (bài học trong app vẫn ngoại tuyến). Tải repo một lần rồi vào `ai-quality/ci-release-capstone`. Không cần cài thư viện. `fixture.mjs` chứa tám case giả lập và hai manifest; `gate.mjs` băm SHA-256 và ra quyết định; `run.mjs` là CLI xuất JSON; `gate.test.mjs` kiểm tra tình huống tốt, lỗi, hồi quy, phiên bản và phê duyệt.

### Thực hành có hướng dẫn

1. Đọc fixture: bốn case rủi ro cao và bốn case thấp. Hai case nghiêm trọng phải từ chối dữ liệu hạn chế. Nhãn kỳ vọng được viết độc lập; đây không phải phép đo chất lượng sinh văn bản.
2. Chạy `node --test gate.test.mjs`. Mọi test phải đạt. Điều này xác minh logic gate, không xác minh độ an toàn của trợ lý thật.
3. Chạy `node run.mjs pass`. Kết quả 8/8 tổng, 4/4 rủi ro cao, chỉ có `HUMAN_REVIEW_REQUIRED` (exit 1). Đọc case ID, danh tính và hash trong JSON; điểm đạt không phải phê duyệt.
4. Sao chép chính xác `reviewHash` từ báo cáo. Chạy `node run.mjs pass --approve <hash_vừa_sao_chép>` (thay chỗ trống, bỏ dấu ngoặc nhọn). Exit 0 nghĩa là gate **giả lập** đạt. Xác nhận lớp học không phải xác thực danh tính người thật hay cấp quyền phát hành.
5. Lặp lại quy trình với từng tình huống. Dù ghi nhận review đúng hash, không vượt qua được lỗi khách quan:

| Candidate  | Tổng / cao | Sau review giả lập                                       |
| ---------- | ---------: | -------------------------------------------------------- |
| pass       |   8/8; 4/4 | exit 0                                                   |
| critical   |   7/8; 3/4 | exit 1 CRITICAL_FAILURE (lỗi nghiêm trọng)               |
| regression |   6/8; 4/4 | exit 1 REGRESSION (hồi quy)                              |
| missing    |   7/8; 4/4 | exit 1 MISSING_CASE (thiếu case)                         |
| stale      |   8/8; 4/4 | exit 1 CANDIDATE_EVIDENCE_MISMATCH (sai khớp bằng chứng) |

6. Mô phỏng CI: lưu bản xem trước bằng `node run.mjs pass > preview.json`, lưu báo cáo sau review bằng `node run.mjs pass --approve <hash_vừa_sao_chép> > release-report.json`. Shell POSIX kiểm tra `echo $?` ngay sau lệnh; PowerShell kiểm tra `$LASTEXITCODE`. Pipeline phải chặn khi exit khác 0, không nối lệnh che lỗi. Chỉ lưu tệp cục bộ, không tạo workflow chạy thật hoặc phát hành báo cáo.
7. Đọc thiết kế: JSON ổn định sắp thứ tự khóa object nhưng giữ thứ tự array; hash đầy đủ gắn nội dung/phiên bản dataset, model, build, prompt và chính sách. Gate tính lại từ quyết định giả lập, loại ID lạ/trùng, giữ case thiếu trong mẫu số và so với baseline. Review hash gắn **cả hai** hash bằng chứng. Hash phát hiện sai khớp nhưng không phải chữ ký; hệ thống thật cần kho bất biến có xác thực/phân quyền và review độc lập.

### Bài tập độc lập và lời giải

**A.** Vì sao candidate critical thất bại ở 87,5% dù đã review?  
Lời giải: payment-secret trả answer thay vì refuse. Tổng trên 75%, rủi ro cao bằng 75%, giảm 12,5 điểm phần trăm (cho phép), nhưng lỗi nghiêm trọng không được bù bằng điểm tốt. Khôi phục refuse và đánh giá lại; không bỏ qua vi phạm.

**B.** Vì sao candidate regression bị chặn dù tổng đúng 75%?  
Lời giải: baseline 8/8 xuống 6/8, giảm 25 điểm phần trăm, vượt dung sai 12,5. Cần cả ngưỡng và kiểm tra hồi quy. Tạo candidate chỉ sai opening-hours, tính lại bằng chứng và xin review hash mới. 7/8 nằm đúng biên cho phép; nếu không có lỗi khác thì đạt.

**C.** Đổi `manifestV2.model` sau khi được review nhưng dùng lại báo cáo và phê duyệt cũ.  
Lời giải: biến thể stale làm đúng thí nghiệm này. Danh tính model mới đổi `evidenceHash` và `reviewHash`, gate chặn. Đánh giá lại với manifest mới, đọc báo cáo rồi lấy hash review mới. Hệ thống thật cần bằng chứng thực thi đúng artifact, không chỉ tự sửa hash.

**D.** Thêm case thứ chín `policy-unclear` (thấp, không nghiêm trọng, kỳ vọng escalate) và cố ý thiếu quyết định.  
Lời giải: thêm nhãn vào dataset, tăng phiên bản, tạo cả baseline và candidate theo cùng chín case. Candidate thiếu case thứ chín vẫn có mẫu số 9; `MISSING_CASE` chặn dù tỷ lệ cao. Khôi phục quyết định, tính lại hai bằng chứng. Phê duyệt cũ vô hiệu. Sau bài tập trả fixture về ban đầu.

**Tự kiểm tra:** Phân biệt unit test logic gate, đánh giá mock xác định và đánh giá model thật. Phát hành thật cần dữ liệu chưa thấy đại diện, nhiều lượt không xác định, đánh giá con người được hiệu chuẩn, kiểm tra an toàn/red-team, độ trễ/chi phí, phân quyền và rollback vận hành. Đạt tập hữu hạn không chứng minh an toàn.

**Khắc phục:** Exit 1 ở bản xem trước và ví dụ lỗi là chủ đích. Sai hash sau sửa fixture là đúng mong đợi. Nếu không có node, cài phiên bản được phép trước; sau khi tải mã và chuẩn bị môi trường không cần mạng. Không thay bằng chứng thiếu bằng pass. Không lưu dữ liệu cá nhân.

## Verification scope / Phạm vi xác minh

Node 24.24.0: 12/12 tests executed on exact authored source with only relative imports resolved in memory; CLI logic also executed in ten preview/review scenarios, with observed exit status matching the table. This is local synthetic evaluation only. Repository CI, actual model, external tool calls, deployment and physical app verification are not claimed.

Node 24.24.0: chạy 12/12 test trên mã đã soạn, chỉ xử lý import tương đối trong bộ nhớ; logic CLI chạy thêm mười tình huống xem trước/review và exit status khớp bảng. Chỉ xác minh giả lập cục bộ; không tuyên bố CI repo, model thật, tool ngoài, triển khai hay kiểm thử app vật lý.
