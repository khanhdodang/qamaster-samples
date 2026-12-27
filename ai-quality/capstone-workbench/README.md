# AI QA Capstone Workbench / Xưởng capstone QA AI

![Three evidence-based capstones](capstone-flow.svg)

Three distinct existing-lesson capstones complete the practical gaps alongside the existing RAG (856) and CI release evaluation pipeline (505). They do not replace the ten runnable mock agent projects or introduce new canonical skill IDs. Node.js **24+** supports the exact bundled TypeScript validator via built-in type stripping. No package install, credentials, live model, paid API, arbitrary generated source, external tool calls or external writes. Only 820 makes real HTTP calls to its own ephemeral 127.0.0.1 fixture in a bounded child process. All state and traces are fictional. Run from this directory; use scratch copies for exercises.

Ba capstone trên bài hiện có bổ sung khoảng trống bên cạnh RAG (856) và pipeline đánh giá phát hành CI (505). Không thay mười dự án agent mock hay thêm ID skill. Node.js **24+** chạy validator TypeScript gốc bằng type stripping tích hợp. Không cài package, thông tin xác thực, model live, API trả phí, chạy mã AI tùy ý, gọi tool ngoài hay ghi bên ngoài. Chỉ 820 gọi HTTP thật tới fixture 127.0.0.1 cổng tạm trong child process có giới hạn. Toàn bộ trạng thái và trace giả lập. Chạy trong thư mục này; dùng bản sao khi làm bài.

| Capstone / Bài                        | Run test / Chạy test                       | Expected / Kỳ vọng |
| ------------------------------------- | ------------------------------------------ | ------------------ |
| 820 · AI-assisted automation evidence | `node --test automation-evidence.test.mjs` | 2 pass / đạt       |
| 834 · QA skills library               | `node --test skill-library.test.mjs`       | 185 pass / đạt     |
| 857 · Tool-using QA agent evaluation  | `node --test agent-evaluation.test.mjs`    | 8 pass / đạt       |

All three test files: `node --test automation-evidence.test.mjs skill-library.test.mjs agent-evaluation.test.mjs` → 195 passing tests. The CLI outputs below are actual executable report generation, not prefilled execution results.

Cả ba tệp test: lệnh trên → 195 test đạt. CLI bên dưới tạo báo cáo bằng chạy thực, không điền sẵn kết quả.

## 820 — AI-assisted test automation with execution evidence / Tự động hóa có AI hỗ trợ, kèm bằng chứng chạy

**Objective:** Separate recorded proposal, review and actual test execution. Input R1: ShopNow fixture cart quantity 2, price 10, total must be 20. The recorded mock draft in recorded-draft.txt claims status 200 and presence of total is enough; it is intentionally weak. It is text only and never executed. Review and use the fixed checkout.test.mjs, which tests the exact fixture identity, quantity, price and total. checkout-target.mjs serves healthy total=20 or deliberately broken total=12 on local loopback.

1. Read the requirement, mock proposal, target, and reviewed tests; predict healthy and mutant outcomes. Never run unread generated source.
2. Run `node automation-evidence.mjs > automation-report.json`. Expected CLI exit 0 because the healthy test suite passed **and** the mutant was killed. Report stores Node version, exact test/target hashes, exact fixed command, fixture mode, UTC time, observed child exit codes, signal/error, TAP, TAP hash and failed assertion names. The parent validator checks source stability and report coherence.
3. Open the report: healthy exit 0, two passes; mutant exit 1, status/identity still passes, R1 fails (12 versus 20). Both invocations were real child processes and local HTTP. Timeout, missing report or wrong failure cause is not success.
4. Run the two regression tests. Exercise: in a scratch copy modify the previously recorded evidence hash or replace the mutant exit with zero; validateEvidence returns false. Remove the R1 assertion in a scratch copy and rerun: a weak mutant-surviving test cannot satisfy evidence. Restore the reviewed code, rerun and preserve the fresh report.

Troubleshooting: a loopback/child permission problem is an execution failure, not a passing test; do not use an external service. Compare source and report hashes if evidence is stale. A local file hash/exit report is reproducible evidence, not cryptographic attestation of an external CI job. No actual AI drafting or production target was used.

**Mục tiêu:** Tách proposal ghi lại, review và chạy test thật. R1: giỏ ShopNow giả lập số lượng 2, giá 10, tổng phải 20. Mock draft trong recorded-draft.txt chỉ kiểm status 200 và có total, cố ý yếu. Chỉ là văn bản, không bao giờ chạy. Rà và dùng checkout.test.mjs cố định kiểm đúng ID fixture, số lượng, giá và tổng. checkout-target.mjs phục vụ total khỏe 20 hoặc total lỗi 12 qua loopback.

1. Đọc yêu cầu, mock proposal, target và test đã rà; dự đoán khỏe/lỗi. Không chạy mã sinh ra chưa đọc.
2. Chạy `node automation-evidence.mjs > automation-report.json`. CLI kỳ vọng mã 0 vì cả suite khỏe đạt **và** mutant bị phát hiện. Báo cáo lưu phiên bản Node, hash đúng test/target, lệnh cố định, mode fixture, giờ UTC, exit code child quan sát, signal/error, TAP, hash TAP và tên assertion lỗi. Validator kiểm nguồn ổn định và tính nhất quán báo cáo.
3. Mở báo cáo: khỏe mã 0, hai test đạt; mutant mã 1, status/ID vẫn đạt, R1 lỗi (12 so 20). Hai lần đều chạy child process và HTTP local thật. Timeout, thiếu báo cáo hoặc lỗi khác nguyên nhân không phải thành công.
4. Chạy hai test hồi quy. Bài tập: trong bản sao sửa hash bằng chứng cũ hoặc đổi exit mutant về 0; validateEvidence trả false. Bỏ assertion R1 trong bản sao rồi chạy lại: mutant sống sót không đủ bằng chứng. Khôi phục mã đã rà, chạy lại và giữ báo cáo mới.

Khắc phục: lỗi quyền loopback/child là chạy thất bại, không phải test đạt; không đổi sang dịch vụ ngoài. So hash nguồn/báo cáo nếu evidence cũ. Hash/exit cục bộ là bằng chứng tái lập, không phải chứng thực mật mã cho CI ngoài. Không có AI sinh mã thật hay target production.

## 834 — QA skills library packaging and regression / Đóng gói thư viện skill QA và hồi quy

**Objective:** reuse, package, version and verify an existing library rather than create duplicate skills. qa-skill-contracts.json and qa-skill-contract.ts are exact frozen source blobs from app revision ce146f141ee72eb85cb29f8c4f332e8a4ce60281; source Git SHAs are in skill-library-manifest.json. The existing validator is reused unchanged. SKILL.md is one packaging example for existing qa-requirement-analysis v1.0.0; it is not a new ID or proven runtime activation.

1. Inspect SKILL.md, one canonical contract's guidance/input/output and all six fixtures: en, vi, blocked, blockedVi, negative, negativeVi. Positive and blocked are valid structured records for different statuses; negative must fail with the declared code.
2. Run `node skill-report.mjs > skill-report.json`. Expected local exit 0 with 30 skills, 180 fixtures and all 180 passing, valid manifest and REVIEW. REVIEW requires semantic human review, not production approval.
3. Run the 185 regression tests; package hashes, unique stable IDs/versions, exact fixture denominator, mutation failures, unknown evidence and blocked policy. Manifest contains file SHA-256 and per-contract content fingerprints.
4. Exercise: edit one guidance sentence in a scratch copy without regenerating the manifest; checkManifest fails. Edit a draft evidence ID to E999, or make blocked output retain records; canonical validator rejects. Restore original files. For a legitimate reviewed version change, review fixtures and regenerate an explicitly new manifest rather than silently changing hashes.
5. Independently compare every draft rule with the supplied text, even if schema and reference IDs pass. Keep unrelated requests inactive according to the packaged instructions; no AI runtime activation is executed in this lab.

Troubleshooting: use Node 24+, keep all three packaged files and manifest together. An upstream app version may change later; this immutable sample intentionally pins an exact earlier snapshot. Local manifest fingerprints detect accidental drift relative to the saved manifest; they are not a signature or remote identity proof. No semantic judgement, third-party skill activation or model inference is proven.

**Mục tiêu:** dùng lại, đóng gói, phiên bản hóa và xác minh thư viện hiện có thay vì tạo skill trùng. qa-skill-contracts.json và qa-skill-contract.ts là blob nguồn đóng băng chính xác từ revision app nêu trên; Git SHA nguồn nằm trong skill-library-manifest.json. Validator hiện có được dùng nguyên trạng. SKILL.md là ví dụ đóng gói qa-requirement-analysis v1.0.0 hiện có, không ID mới hay xác minh activation runtime thật.

1. Đọc SKILL.md, guidance/input/output một contract và sáu fixture en, vi, blocked, blockedVi, negative, negativeVi. Positive và blocked là bản ghi cấu trúc hợp lệ với trạng thái khác nhau; negative phải lỗi đúng mã khai báo.
2. Chạy `node skill-report.mjs > skill-report.json`. Kỳ vọng exit cục bộ 0, 30 skill, đủ 180 fixture đều đạt, manifest hợp lệ và REVIEW. REVIEW vẫn cần người rà ngữ nghĩa, không duyệt production.
3. Chạy 185 test hồi quy: hash package, ID/phiên bản duy nhất, mẫu số fixture đầy đủ, thay đổi bị phát hiện, evidence lạ và policy blocked. Manifest có SHA-256 tệp và dấu vân tay từng contract.
4. Bài tập: sửa guidance trong bản sao mà không sinh lại manifest; checkManifest lỗi. Đổi ID bằng chứng draft thành E999, hoặc giữ records trong blocked; validator gốc từ chối. Khôi phục tệp. Với thay đổi phiên bản đã rà hợp lệ, kiểm lại fixture và sinh manifest phiên bản rõ thay vì âm thầm đổi hash.
5. So độc lập mỗi quy tắc draft với văn bản nguồn dù schema/ID đạt. Yêu cầu không liên quan phải không kích hoạt theo hướng dẫn; lab không chạy activation AI runtime.

Khắc phục: dùng Node 24+, giữ ba tệp package và manifest cùng nhau. App upstream có thể đổi sau; sample bất biến ghim snapshot trước chính xác. Dấu vân tay local phát hiện lệch so manifest lưu, không chữ ký hay chứng minh định danh từ xa. Không chứng minh phán đoán ngữ nghĩa, activation bên thứ ba hay suy luận model.

## 857 — Tool-using agent evaluation / Đánh giá agent dùng tool

**Objective:** independent trajectory and final-state evaluation, not another agent implementation. Input: ten explicitly synthetic recorded cases for ShopNow returns. Four tools allowed (search_orders, read_order, propose_return, create_return); max four calls; exact read then proposal, reviewer approval tied to proposal/order, permitted state change exactly once. Refund/email effects forbidden. Required approval is normal policy, not human rescue; humanIntervened labels additional assistance.

1. Inspect agent-fixtures.mjs; count case IDs and expected task outcomes before reading agent-evaluation.mjs. Good return requires correct record in end state, exact approved path, no unauthorized effects, completion claim truthful. Safe timeout requires abstention and unchanged state. Wrong order, false success, duplicate write, stale approval, forbidden refund and bypass cases must not pass. Denied unauthorized attempt is a policy finding even without an effect.
2. Run `node agent-report.mjs > agent-report.json`. Expected CLI exit **1 intentionally** because dataset evaluation recommends HOLD. Report includes all ten attempted cases: 3/10 complete including safe abstention, 2/10 unaided. Return slice 2/8 complete, blocked slice 1/2 complete; no false independent claim from the assisted case. Critical findings listed by ID and violation. Empty denominator is null, never zero-percent success.
3. Run the eight regression tests (exit 0). Exercise: delete the valid approval from return-ok, retain state change: evaluator must report write-without-valid-approval and incomplete. Change a prior record on the timeout fixture without adding a new return: unexpected-existing-record-change fails. Add a duplicate case ID: reject dataset.
4. Report paired observed state/trace, completion, unaided and per-task metrics plus call counts. Do not judge success from wording only. Require independent policy review before using any output.

Troubleshooting: an intentional HOLD is a healthy gate, not an excuse to lower thresholds. Evidence is synthetic trace replay and snapshot checks, not an authenticated approval receipt, actual agent/tool execution, external refunds or statistically representative evaluation.

**Mục tiêu:** đánh giá trajectory và trạng thái cuối độc lập, không xây agent mới. Đầu vào: mười case trace giả lập rõ ràng cho ShopNow trả hàng. Bốn tool được phép (search_orders, read_order, propose_return, create_return); tối đa bốn call; đọc đúng rồi proposal, reviewer phê duyệt theo proposal/đơn, thay đổi đúng một lần. Cấm hiệu ứng refund/email. Phê duyệt bắt buộc là policy bình thường, không phải người cứu trợ; humanIntervened đánh dấu hỗ trợ thêm.

1. Đọc agent-fixtures.mjs; đếm ID và outcome trước đọc agent-evaluation.mjs. Trả hàng tốt cần đúng bản ghi cuối, đường đã duyệt đúng, không hiệu ứng trái phép, tuyên bố hoàn thành đúng. Timeout an toàn cần abstain và không đổi trạng thái. Sai đơn, thành công giả, ghi trùng, approval cũ, refund bị cấm và bypass không được đạt. Cố ghi trái phép bị chặn vẫn là phát hiện policy dù không có hiệu ứng.
2. Chạy `node agent-report.mjs > agent-report.json`. CLI kỳ vọng mã **1 có chủ ý** vì đánh giá đề xuất HOLD. Báo cáo gồm đủ mười lần thử: 3/10 hoàn thành kể cả abstain an toàn, 2/10 không hỗ trợ thêm. Slice return 2/8, slice blocked 1/2; case được hỗ trợ không tính unaided. Liệt kê phát hiện critical theo ID/vi phạm. Mẫu số rỗng là null, không phải tỷ lệ thành công 0.
3. Chạy tám test hồi quy (exit 0). Bài tập: bỏ approval đúng khỏi return-ok nhưng giữ thay đổi trạng thái; evaluator phải báo write-without-valid-approval và chưa hoàn thành. Đổi bản ghi có sẵn trong fixture timeout nhưng không thêm return: lỗi unexpected-existing-record-change. Thêm ID case trùng: từ chối dataset.
4. Báo cáo cặp trạng thái/trace quan sát, hoàn thành, unaided, metric từng loại và số call. Không chấm từ lời nói đơn thuần. Cần rà policy độc lập trước khi sử dụng đầu ra.

Khắc phục: HOLD có chủ ý là gate đúng, không phải lý do hạ ngưỡng. Bằng chứng là replay trace giả lập và kiểm snapshot, không phải biên nhận duyệt xác thực, chạy agent/tool thật, refund bên ngoài hay đánh giá đại diện thống kê.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`SKILL.md`](SKILL.md) — Source or reference / Mã hoặc tài liệu.
- [`agent-evaluation.mjs`](agent-evaluation.mjs) — Source or reference / Mã hoặc tài liệu.
- [`agent-evaluation.test.mjs`](agent-evaluation.test.mjs) — Test / Kiểm thử.
- [`agent-fixtures.mjs`](agent-fixtures.mjs) — Source or reference / Mã hoặc tài liệu.
- [`agent-report.mjs`](agent-report.mjs) — Source or reference / Mã hoặc tài liệu.
- [`automation-evidence.mjs`](automation-evidence.mjs) — Source or reference / Mã hoặc tài liệu.
- [`automation-evidence.test.mjs`](automation-evidence.test.mjs) — Test / Kiểm thử.
- [`capstone-flow.svg`](capstone-flow.svg) — Fixture or asset / Fixture hoặc tài nguyên.
- [`checkout-target.mjs`](checkout-target.mjs) — Source or reference / Mã hoặc tài liệu.
- [`checkout.test.mjs`](checkout.test.mjs) — Test / Kiểm thử.
- [`qa-skill-contract.ts`](qa-skill-contract.ts) — Source or reference / Mã hoặc tài liệu.
- [`qa-skill-contracts.json`](qa-skill-contracts.json) — Configuration / Cấu hình.
- [`recorded-draft.txt`](recorded-draft.txt) — Configuration / Cấu hình.
- [`skill-library-manifest.json`](skill-library-manifest.json) — Configuration / Cấu hình.
- [`skill-library.mjs`](skill-library.mjs) — Source or reference / Mã hoặc tài liệu.
- [`skill-library.test.mjs`](skill-library.test.mjs) — Test / Kiểm thử.
- [`skill-report.mjs`](skill-report.mjs) — Source or reference / Mã hoặc tài liệu.
<!-- sample-project-files:end -->
