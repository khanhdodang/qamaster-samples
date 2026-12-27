# Mobile AI-assisted evidence review / Rà soát bằng chứng kiểm thử di động với AI hỗ trợ

**Canonical companion: lesson 817, Explaining a failing test with AI and checking the explanation.** Mobile practice connects to lessons 708, 748 and 758 (evidence correlation, flaky runs, artifacts). This is an extra hypothetical BookCart-like matrix, not the native BookCart binary or device run. Node.js 22+, zero dependencies, no external model, API, account, cloud, device or network after downloading source. No customer data; all IDs and raw-log markers fictional. MIT.

**Bổ trợ bài chuẩn 817, Giải thích test lỗi với AI và kiểm tra lời giải thích.** Liên hệ bài di động 708, 748 và 758 (tương quan bằng chứng, test không ổn định, artifact). Đây là ma trận giả lập kiểu BookCart, không phải app BookCart native hay lượt chạy thiết bị. Node.js 22+, không phụ thuộc, không model/API/tài khoản/cloud/thiết bị/mạng sau khi tải mã. Không dữ liệu khách hàng; mọi ID và dấu hiệu log đều hư cấu. MIT.

![Flow diagram: plan, allowlisted evidence, matrix oracle, mock AI claims, review](flow.svg)

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`fixture.mjs`](fixture.mjs) — Source or reference / Mã hoặc tài liệu.
- [`flow.svg`](flow.svg) — Fixture or asset / Fixture hoặc tài nguyên.
- [`review.mjs`](review.mjs) — Source or reference / Mã hoặc tài liệu.
- [`review.test.mjs`](review.test.mjs) — Test / Kiểm thử.
- [`run.mjs`](run.mjs) — Source or reference / Mã hoặc tài liệu.
<!-- sample-project-files:end -->

## English

**Objectives (45 minutes):** compare expected against observed results for the exact build, device, run and scenario; distinguish supported facts, contradiction, missing citations and conflicting observations; reject unsupported root-cause claims; protect raw evidence before any AI prompt.

**Preparation (5 min):** open a desktop terminal in this folder. Read `fixture.mjs` for the six planned cases (three scenarios on Android and iOS), seven evidence records and eight structured mock AI claims. `review.mjs` is the worked solution. `run.mjs` prints a JSON review and uses exit 1 for review required; `review.test.mjs` verifies the oracle.

### Guided practice (15 min)

1. Inspect the table before running code. Real device aliases, build versions, artifact association and identity must be collected in your authorized environment; this exercise uses fictional aliases only.

| Case | Candidate scope             | Expected               | Available observation | Oracle   |
| ---- | --------------------------- | ---------------------- | --------------------- | -------- |
| T01  | Android B2 R01 lifecycle    | cartItems 1            | E01 = 1               | pass     |
| T02  | iOS B2 R02 lifecycle        | cartItems 1            | E02 = 0               | fail     |
| T03  | Android B2 R03 permissions  | checkoutAvailable true | E03 = true            | pass     |
| T04  | iOS B2 R04 permissions      | checkoutAvailable true | E04 true, **B1**      | missing  |
| T05  | Android B2 R05 offline sync | confirmations 1        | E05 = 2               | fail     |
| T06  | iOS B2 R06 offline sync     | confirmations 1        | E06 = 1 and E07 = 2   | conflict |

2. Run `node run.mjs`. Expect matrix total 6, pass 2, fail 2, missing 1, conflict 1; one out-of-plan record. Exit 1 and HUMAN_REVIEW_REQUIRED are intentional. In POSIX shell inspect `echo $?` immediately; PowerShell uses `$LASTEXITCODE`.
3. Read `claimReviews`. Claims carry an exact scope, a single observed fact/value and citation IDs. A mock AI claim is not an evidence record. Separate the observation from the explanatory cause.

| Claim | Predicted result | Why                                                                    |
| ----- | ---------------- | ---------------------------------------------------------------------- |
| C01   | supported        | E01 matches observed cart count                                        |
| C02   | contradicted     | E02 is 0, not claimed 1                                                |
| C03   | unverifiable     | cites Android while claiming iOS                                       |
| C04   | unverifiable     | cites older build B1                                                   |
| C05   | supported        | E05 shows 2 confirmations; product invariant fails, root cause unknown |
| C06   | unverifiable     | E07 conflicts with cherry-picked E06                                   |
| C07   | unverifiable     | E99 is invented/missing                                                |
| C08   | invalid          | unsupported rootCause field and free-text value                        |

4. Compare eight claim results: 2 supported, 1 contradicted, 4 unverifiable, 1 invalid. Only two of six case rows have a supported claim. Run `node --test review.test.mjs`; expect 13 tests passing.
5. Follow the code: sanitize uses a closed schema for aliases, IDs, scenarios, facts and values, rejecting duplicate evidence IDs and ignoring raw fields. compare joins the full scope, keeps all planned cases in the denominator, and distinguishes null missing/conflict from real numeric zero and boolean false. reviewMobile checks citations and all matching observations, not only the claim's chosen record. It checks the entire matrix has supported claims and no rejected rows before reporting narrow evidence completeness. It never executes proposed AI commands or emits raw source text.

### Teacher-guided exercise and reference solutions (15 min)

**A — Missing iOS permission evidence.** Add a new E08 observation with `{run:'R04',device:'IOS-I',build:'B2',scenario:'permissions',fact:'checkoutAvailable',value:true,evidenceId:'E08'}`. Replace C03's citation with `['E08']`; rerun. T04 changes from missing to pass; C03 becomes supported. C04 remains unverifiable because it still cites B1. This is a modified synthetic fixture, not a device rerun.

**B — Conflicting sync.** Why not remove E07 merely because E06 supports the model? Solution: both share the same candidate scope; conflict is a result, not proof of flakiness or cause. Keep both, request a repeated authorized run with distinct run ID and known instrumentation and establish which measurement is valid. In the synthetic exercise deliberately change E07's value to 1 and rerun to see T06 become pass and C06 supported; this is correcting mock data, never editing actual history.

**C — Wrong conclusion or valid defect.** C02 claims iOS cart preserved, but E02 observes zero. Change C02's claimed value to 0 with E02 unchanged; C02 becomes supported, T02 remains fail. C05 is already supported and T05 fails. The test system has identified broken business invariants, not independently proven memory leak or server retries. Ask for a correlated lifecycle trace or idempotency log before naming a root cause. Never change expected values to silence an observed defect.

**D — Missing explanation for a passing row.** T03 passes, but C03 is a claim about iOS and does not cover T03. Add C09 with Android R03 B2 permissions, checkoutAvailable true, citation E03. Cases with supported claims rises from 2 to 3 if starting from original fixture. Even if the matrix is all green, a missing claim is not a validated explanation. Additional tests include a fully corrected synthetic matrix and a complete explanation; only that narrow case clears the recommendation. Restore original fixture afterwards.

**Independent practice (5 min):** create two new cases with distinct fictional run aliases R07/R08 and case IDs T07/T08. Start from T01; for T07 cite a stale B1 observation and verify that the planned B2 remains missing. For T08 create an exact B2 observation and cite it. Add one assertion for each result. Never use personal information as test data.

**Quiz and answer key (5 min):**

- Q: Does supported claim imply a passing test? A: No; C05 is supported evidence of failure.
- Q: Can an old build fill a missing candidate result? A: No; use a scoped candidate rerun.
- Q: Why reject one-of-two cited conflicts? A: Evidence must account for contradictory matching observations.
- Q: Does a 13-test unit-test success prove an Android or iOS app was tested? A: No. It verifies only this synthetic oracle.

**Homework:** design an authorized mobile recovery scenario on paper, write build/device/run identifiers, expected state, evidence schema and one mock false claim. Add synthetic tests for missing, contradictory and supported cases. Do not collect native or production data for this homework.

**Troubleshooting:** Node 22+, check current directory and spelling. Exit 1 is expected. A missing citation is not a pass; report unknown and obtain relevant evidence. The allowlist protects this closed classroom fixture only; real logs, screenshots, accessibility trees and free-form text need independent approved sanitization. No live AI, native execution, or authorization is claimed.

## Tiếng Việt

**Mục tiêu (45 phút):** so kết quả kỳ vọng và quan sát theo đúng build, máy, run và kịch bản; phân biệt dữ kiện được hỗ trợ, mâu thuẫn, thiếu trích dẫn, quan sát xung đột; bác bỏ kết luận nguyên nhân thiếu bằng chứng; bảo vệ log thô trước khi gửi AI.

**Chuẩn bị (5 phút):** mở terminal máy tính ở thư mục này. Đọc `fixture.mjs`: sáu case (ba kịch bản trên Android/iOS), bảy dòng bằng chứng và tám nhận định AI giả lập có cấu trúc. `review.mjs` là lời giải, `run.mjs` xuất JSON và exit 1 khi cần review; `review.test.mjs` kiểm tra oracle.

### Thực hành có hướng dẫn (15 phút)

1. Đọc bảng trước khi chạy mã. Alias thiết bị, build, liên kết artifact và danh tính cần thu từ môi trường được phép khi làm thật; bài này chỉ dùng alias hư cấu.

| Case | Phạm vi candidate           | Kỳ vọng                | Quan sát              | Oracle   |
| ---- | --------------------------- | ---------------------- | --------------------- | -------- |
| T01  | Android B2 R01 lifecycle    | cartItems 1            | E01 = 1               | đạt      |
| T02  | iOS B2 R02 lifecycle        | cartItems 1            | E02 = 0               | lỗi      |
| T03  | Android B2 R03 permissions  | checkoutAvailable true | E03 = true            | đạt      |
| T04  | iOS B2 R04 permissions      | checkoutAvailable true | E04 true nhưng **B1** | thiếu    |
| T05  | Android B2 R05 offline sync | confirmations 1        | E05 = 2               | lỗi      |
| T06  | iOS B2 R06 offline sync     | confirmations 1        | E06 = 1 và E07 = 2    | xung đột |

2. Chạy `node run.mjs`. Mong đợi tổng 6, đạt 2, lỗi 2, thiếu 1, xung đột 1; một dòng ngoài kế hoạch. Exit 1 và HUMAN_REVIEW_REQUIRED là chủ đích. Shell POSIX xem `echo $?` ngay lập tức; PowerShell dùng `$LASTEXITCODE`.
3. Đọc `claimReviews`. Mỗi nhận định chứa đúng phạm vi, một dữ kiện/giá trị và ID trích dẫn. Nhận định AI giả lập không phải bằng chứng. Tách quan sát khỏi nguyên nhân diễn giải.

| Claim | Kết quả dự đoán              | Vì sao                                                   |
| ----- | ---------------------------- | -------------------------------------------------------- |
| C01   | supported (hỗ trợ)           | E01 khớp số sách                                         |
| C02   | contradicted (mâu thuẫn)     | E02 là 0, không phải 1                                   |
| C03   | unverifiable (chưa xác minh) | trích Android nhưng nhận định iOS                        |
| C04   | unverifiable                 | trích build B1 cũ                                        |
| C05   | supported                    | E05 có 2 xác nhận; vi phạm bất biến, chưa rõ nguyên nhân |
| C06   | unverifiable                 | E07 xung đột với E06 được chọn                           |
| C07   | unverifiable                 | E99 không có thật/thiếu                                  |
| C08   | invalid (không hợp lệ)       | trường rootCause và giá trị văn bản ngoài hợp đồng       |

4. So tám kết quả: hỗ trợ 2, mâu thuẫn 1, chưa xác minh 4, không hợp lệ 1. Chỉ hai trong sáu case có nhận định được hỗ trợ. Chạy `node --test review.test.mjs`; mong đợi 13 test đạt.
5. Đọc mã: sanitize dùng schema đóng cho alias, ID, kịch bản, dữ kiện và giá trị; loại ID bằng chứng trùng và bỏ các trường log thô. compare nối đúng phạm vi, giữ mọi case trong mẫu số, phân biệt thiếu/xung đột (null) với số 0 hay boolean false thật. reviewMobile kiểm tra trích dẫn và toàn bộ quan sát khớp, không chỉ dòng AI chọn. Yêu cầu mọi case đều có nhận định hỗ trợ và không có dòng bị loại trước khi kết luận đủ bằng chứng trong phạm vi hẹp. Không thực thi lệnh AI hay xuất log thô.

### Bài tập có hướng dẫn và lời giải (15 phút)

**A — Thiếu bằng chứng quyền iOS.** Thêm E08 `{run:'R04',device:'IOS-I',build:'B2',scenario:'permissions',fact:'checkoutAvailable',value:true,evidenceId:'E08'}`. Đổi trích dẫn C03 thành `['E08']`; chạy lại. T04 từ thiếu thành đạt, C03 được hỗ trợ. C04 vẫn chưa xác minh vì trích B1. Đây chỉ sửa fixture giả lập, không chạy thiết bị.

**B — Đồng bộ xung đột.** Vì sao không bỏ E07 chỉ vì E06 ủng hộ model? Lời giải: hai quan sát cùng phạm vi candidate; xung đột là một kết quả, không chứng minh flaky hay nguyên nhân. Giữ cả hai, yêu cầu chạy lại được phép với run mới và hệ thống đo đã biết, xác minh phép đo nào đúng. Trong mô phỏng đổi giá trị E07 thành 1 để thấy T06 đạt và C06 được hỗ trợ; chỉ sửa dữ liệu mock, không sửa lịch sử thật.

**C — Kết luận sai hay lỗi thật quan sát được.** C02 nói giữ giỏ iOS, E02 lại bằng 0. Đổi giá trị C02 thành 0, giữ E02; C02 được hỗ trợ, T02 vẫn lỗi. C05 đã được hỗ trợ và T05 lỗi. Chỉ xác định được bất biến nghiệp vụ bị vi phạm, chưa chứng minh rò bộ nhớ hay retry server. Yêu cầu trace vòng đời hoặc log idempotency tương quan trước khi nêu nguyên nhân. Không sửa expected để che lỗi.

**D — Thiếu giải thích cho case đạt.** T03 đạt nhưng C03 nhận định iOS nên không phủ T03. Thêm C09 với Android R03 B2 permissions, checkoutAvailable true, trích E03. Nếu dùng fixture gốc, số case có nhận định hỗ trợ tăng từ 2 lên 3. Ma trận xanh nhưng thiếu giải thích không có nghĩa giải thích đã được kiểm tra. Test cuối có ma trận giả lập đã sửa đúng và giải thích đầy đủ; chỉ tình huống hẹp đó mới qua. Sau bài tập trả fixture về gốc.

**Luyện độc lập (5 phút):** tạo hai case với alias run hư cấu R07 và R08: lấy T01 làm mẫu, case đầu trích B1 cũ, xác minh B2 vẫn thiếu; case thứ hai thêm quan sát B2 đúng và trích nó. Dùng ID case T07/T08 mới và scope riêng, vì oracle yêu cầu không trùng. Thêm mỗi kết quả một assertion. Không dùng dữ liệu cá nhân.

**Quiz và đáp án (5 phút):**

- Nhận định được hỗ trợ có nghĩa test đạt? Không; C05 hỗ trợ bằng chứng lỗi.
- Build cũ có thay kết quả candidate thiếu? Không; cần lượt chạy candidate đúng phạm vi.
- Vì sao không chọn một trong hai quan sát xung đột? Cần xét mọi quan sát khớp.
- 12 unit test đạt có chứng minh đã chạy Android/iOS? Không; chỉ xác minh oracle giả lập.

**Bài về nhà:** thiết kế trên giấy một kịch bản phục hồi mobile được phép, ghi build/device/run, trạng thái kỳ vọng, schema bằng chứng và một nhận định sai giả lập. Thêm test với dữ liệu hư cấu cho thiếu, mâu thuẫn và hỗ trợ. Không thu dữ liệu native/sản xuất cho bài này.

**Khắc phục:** Node 22+, kiểm tra thư mục/tên tệp. Exit 1 là mong đợi; trích dẫn thiếu không phải đạt, báo chưa rõ và lấy đúng bằng chứng. Allowlist chỉ bảo vệ fixture đóng này; log thật, ảnh, cây accessibility và văn bản tự do cần quy trình làm sạch độc lập được phép. Không tuyên bố chạy AI thật, native hoặc cấp quyền.

## Verification / Xác minh

Node 24.24.0: 12/13 tests executed against exact authored sources with relative imports resolved in memory; CLI source executed and produced the predicted six-case/eight-claim report, exit 1, no raw markers. Original synthetic exercise, no model/device/CI run. / Node 24.24.0: chạy 12/13 test trên mã đã soạn với import tương đối trong bộ nhớ; mã CLI xuất báo cáo sáu case/tám nhận định đúng dự đoán, exit 1, không lộ marker thô. Bài tập giả lập nguyên bản, không chạy model/thiết bị/CI.
