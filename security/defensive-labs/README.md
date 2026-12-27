# QA Masterclass — Defensive security labs

Node.js 22+; standard library only. Run a specific sample with `node lab-96.mjs` or all with `for f in lab-*.mjs; do node "$f" || exit 1; done`. Each successful program prints PASS plus its canonical lecture ID; assertion failure exits nonzero. No network calls, credentials, real data or production targets.

Dùng Node.js 22 trở lên, chỉ thư viện chuẩn. Chạy tệp theo ID bài học hoặc toàn bộ bằng lệnh trên. Chương trình thành công in PASS cùng ID; assertion thất bại trả mã khác không. Không dùng mạng, thông tin xác thực, dữ liệu thật hay đích sản xuất.

These programs check deterministic synthetic decisions and evidence; they are not actual application scanning or certification.
Các chương trình chỉ kiểm tra quyết định và bằng chứng giả lập xác định; không quét ứng dụng thật hay chứng nhận.

## Labs and worked variations

### 96 — Authentication vs. authorization

A signed-in customer requests a manager-only report. Authentication verifies identity; authorization checks permission on the requested resource. In this fictional contract 401 means no identity and 403 means authenticated but denied.

Khách đã đăng nhập yêu cầu báo cáo chỉ dành cho quản lý. Xác thực kiểm tra danh tính; phân quyền kiểm tra quyền trên tài nguyên. Trong hợp đồng giả lập này 401 là thiếu danh tính và 403 là đã xác thực nhưng bị từ chối.

Exercise/solution: Add an unauthenticated manager claim; expect 401 rather than 200.

Bài tập/lời giải: Thêm khai báo quản lý chưa xác thực; kỳ vọng 401 thay vì 200.

### 97 — Access-control testing

Two synthetic customers each own a different order. Server authorization must bind identity and object ownership; denied reads must return no private order data.

Hai khách giả lập mỗi người sở hữu đơn khác nhau. Phân quyền máy chủ phải gắn danh tính và quyền sở hữu đối tượng; đọc bị từ chối không trả dữ liệu đơn riêng tư.

Exercise/solution: Request order B as customer A; expect a denial and no body.

Bài tập/lời giải: Yêu cầu đơn B với khách A; kỳ vọng từ chối và không có body.

### 98 — Input validation and injection risks

A quantity field expects an integer between 1 and 99. Validate parsed input at the boundary; input validation complements but does not replace parameterized database operations and output encoding.

Trường số lượng yêu cầu số nguyên từ 1 tới 99. Xác thực đầu vào đã phân tích ở ranh giới; xác thực bổ sung nhưng không thay truy vấn tham số hóa và mã hóa đầu ra.

Exercise/solution: Add string '2', fractional 1.5 and 100; all must be rejected by the stated typed contract.

Bài tập/lời giải: Thêm chuỗi '2', 1.5 và 100; tất cả bị từ chối theo hợp đồng kiểu đã nêu.

### 99 — Cross-site scripting (XSS) concepts

A book title contains characters that are meaningful in HTML. Treat text as data. Prefer textContent for DOM text and contextual encoding at the rendering boundary; this model covers HTML text nodes only, not attributes, URLs or scripts.

Tên sách chứa ký tự có ý nghĩa trong HTML. Coi văn bản là dữ liệu. Ưu tiên textContent cho văn bản DOM và mã hóa đúng ngữ cảnh khi render; mô hình chỉ bao phủ text HTML, không phải thuộc tính, URL hay script.

Exercise/solution: Add a title containing an ampersand: expect its encoded text representation.

Bài tập/lời giải: Thêm tên có dấu và: kỳ vọng dạng văn bản đã mã hóa.

### 100 — Session and password-reset testing

An expired synthetic session and a used reset token are rejected. Expiry and single-use reset state are separate controls; test equality at expiry and invalidate used reset state. Never place actual reset tokens in logs.

Phiên giả lập hết hạn và token đặt lại đã dùng bị từ chối. Hết hạn và trạng thái đặt lại dùng một lần là kiểm soát riêng; kiểm tra đúng thời điểm hết hạn và vô hiệu trạng thái đã dùng. Không ghi token thật vào log.

Exercise/solution: Check a token at its exact expiration timestamp: expect false.

Bài tập/lời giải: Kiểm tra token đúng thời điểm hết hạn: kỳ vọng false.

### 101 — Sensitive-data exposure

A customer summary endpoint has internal fields not approved for the response. Use a response allowlist and compare the entire approved projection. Do not store or log actual personal data in test fixtures.

API tóm tắt khách có trường nội bộ không được phép trả về. Dùng danh sách trường trả về được phép và so sánh toàn bộ projection. Không lưu hay ghi log dữ liệu cá nhân thật trong fixture.

Exercise/solution: Add an internal note to the source record; the public projection stays unchanged.

Bài tập/lời giải: Thêm ghi chú nội bộ vào bản ghi nguồn; projection công khai vẫn không đổi.

### 102 — Introduction to the OWASP Top 10

The release owner uses OWASP categories to review known risks before a fictional release. Risk categories help organize review; they are not a comprehensive test plan or certification. Map each relevant risk to a requirement, evidence and owner.

Người phụ trách phát hành dùng nhóm rủi ro OWASP để review trước bản phát hành giả lập. Nhóm rủi ro giúp tổ chức review; không phải kế hoạch đầy đủ hay chứng nhận. Ánh xạ rủi ro liên quan với yêu cầu, bằng chứng và người phụ trách.

Exercise/solution: Remove evidence for access control: the review remains incomplete.

Bài tập/lời giải: Bỏ bằng chứng kiểm soát truy cập: review vẫn chưa hoàn tất.

### 266 — Security testing scope and authorization

The QA team may test only the isolated checkout fixture, not a production host. Define authorized target, permitted operation, time window and owner before any security test. Stop when authorization is missing or scope changes.

Nhóm QA chỉ được kiểm thử fixture checkout cô lập, không phải máy chủ sản xuất. Xác định đích được phép, thao tác, thời gian và người duyệt trước kiểm thử bảo mật. Dừng khi thiếu quyền hoặc phạm vi thay đổi.

Exercise/solution: Change fixture ID to production: the local approval model denies it.

Bài tập/lời giải: Đổi ID fixture thành production: mô hình phê duyệt cục bộ từ chối.

### 267 — Threat modeling for a checkout feature

Checkout has a browser, service and order store separated by trust boundaries. List assets, data flows and trust boundaries; assign checks for authority, validation and privacy to each boundary. Missing control evidence is unknown, not passed.

Checkout có trình duyệt, dịch vụ và kho đơn phân cách bởi ranh giới tin cậy. Liệt kê tài sản, luồng dữ liệu và ranh giới; gán kiểm tra thẩm quyền, xác thực và riêng tư cho từng ranh giới. Thiếu bằng chứng là chưa rõ, không phải đạt.

Exercise/solution: Remove store ownership evidence; identify the uncovered risk.

Bài tập/lời giải: Bỏ bằng chứng quyền sở hữu ở kho; xác định rủi ro chưa bao phủ.

### 268 — Authentication testing

Login must reject missing identity proof and return a generic rejection for invalid credentials. Use synthetic account records and test positive/negative outcomes; distinguish identity proof from client-provided role labels. Generic error text must not reveal account existence.

Đăng nhập phải từ chối thiếu chứng minh danh tính và trả lỗi chung cho thông tin sai. Dùng bản ghi tài khoản giả lập, kiểm tra dương/âm; phân biệt chứng minh danh tính với nhãn role từ client. Lỗi chung không được tiết lộ tài khoản tồn tại.

Exercise/solution: Compare two invalid login decisions: expect identical response shape.

Bài tập/lời giải: So sánh hai quyết định đăng nhập sai: kỳ vọng response giống nhau.

### 269 — Authorization and object ownership

A service receives an established identity and a requested order. Use server-side object ownership from trusted records rather than user-supplied owner data. Denied operations return no protected data or state change.

Dịch vụ nhận danh tính đã xác thực và đơn được yêu cầu. Dùng quyền sở hữu đối tượng từ bản ghi tin cậy phía máy chủ thay vì dữ liệu chủ sở hữu do người dùng cung cấp. Từ chối không trả dữ liệu hay đổi trạng thái.

Exercise/solution: Use actor B for order A and confirm the order is unchanged.

Bài tập/lời giải: Dùng actor B với đơn A và xác nhận đơn không đổi.

### 270 — Session lifecycle and cookie security

A session reaches its configured idle or absolute expiration. Check cookie settings with actual environment evidence; for this synthetic clock model require both time bounds and non-revoked state. Logout must revoke server-side authority.

Phiên đạt ngưỡng hết hạn không hoạt động hoặc tuyệt đối đã cấu hình. Kiểm tra thiết lập cookie với bằng chứng môi trường thật; mô hình đồng hồ yêu cầu cả hai giới hạn thời gian và trạng thái chưa thu hồi. Đăng xuất phải thu hồi thẩm quyền máy chủ.

Exercise/solution: At idle expiration 20 expect false even before absolute expiration 100.

Bài tập/lời giải: Tại hết hạn idle 20 kỳ vọng false dù trước hết hạn tuyệt đối 100.

### 271 — Input validation and injection defense

An order update accepts only documented fields and types. Validate allowlisted schema at the boundary; reject unexpected fields under this contract. Downstream parameterization and authorization still matter.

Cập nhật đơn chỉ chấp nhận trường và kiểu đã tài liệu. Xác thực schema được phép tại ranh giới; từ chối trường bất ngờ theo hợp đồng này. Tham số hóa và phân quyền phía sau vẫn quan trọng.

Exercise/solution: Add an unexpected priority property; expect rejection.

Bài tập/lời giải: Thêm thuộc tính priority ngoài dự kiến; kỳ vọng từ chối.

### 272 — SQL injection awareness and defensive checks

A repository layer looks up a fictional order by an ID parameter. Verify query structure and bound parameters are separate. This spy tests the call contract; a real authorized database integration test must verify its driver behavior.

Lớp repository tìm đơn giả lập theo tham số ID. Xác minh cấu trúc truy vấn và tham số truyền riêng. Spy này kiểm tra hợp đồng gọi; kiểm thử tích hợp DB được phép cần xác minh driver thật.

Exercise/solution: Change input ID to a value containing punctuation; query template must be unchanged and value remain separate.

Bài tập/lời giải: Đổi ID đầu vào thành giá trị có dấu câu; query template giữ nguyên và giá trị vẫn tách riêng.

### 273 — Cross-site scripting output encoding

A title rendered in HTML text contains a less-than sign. Use contextual encoding or text insertion; no universal encoding works for all HTML, attribute, script and URL contexts. Test the selected text context only.

Tên được render trong văn bản HTML có dấu nhỏ hơn. Dùng mã hóa theo ngữ cảnh hoặc chèn văn bản; không có mã hóa chung cho HTML, thuộc tính, script và URL. Chỉ kiểm tra ngữ cảnh văn bản đã chọn.

Exercise/solution: An ampersand followed by a book name must be encoded once.

Bài tập/lời giải: Dấu và trước tên sách phải được mã hóa đúng một lần.

### 274 — CSRF defenses for state changes

A same-site checkout action requires a session-bound request proof under its defined policy. For state changes, validate allowed origin and request proof according to the application's design; do not rely solely on a client button. The model is an abstract contract, not a production CSRF implementation.

Thao tác checkout cùng site cần chứng minh yêu cầu gắn với phiên theo chính sách đã định. Với đổi trạng thái, xác thực origin được phép và chứng minh yêu cầu theo thiết kế; không chỉ dựa nút client. Mô hình là hợp đồng trừu tượng, không phải triển khai CSRF sản xuất.

Exercise/solution: Mark request proof invalid: expect denial and no new order.

Bài tập/lời giải: Đánh dấu proof không hợp lệ: kỳ vọng từ chối và không tạo đơn.

### 275 — Sensitive data exposure review

A checkout diagnostic record must retain correlation but omit private fields. Prefer an explicit allowlist and synthetic log fixtures, and check both response and diagnostic output. Redaction of a single field is not complete privacy assurance.

Bản ghi chẩn đoán checkout giữ tương quan nhưng bỏ trường riêng tư. Ưu tiên danh sách cho phép và log giả lập, kiểm tra cả response và chẩn đoán. Che một trường không bảo đảm toàn bộ riêng tư.

Exercise/solution: Add a new private field, then compare allowed log keys exactly.

Bài tập/lời giải: Thêm trường riêng tư mới rồi so sánh chính xác khóa log cho phép.

### 276 — API security testing with OWASP guidance

The order API requires both identity and object permission. Use OWASP API risks to derive acceptance checks, but test each route and business side effect against its documented contract. A denial must not disclose an order body.

API đơn hàng cần cả danh tính và quyền đối tượng. Dùng rủi ro OWASP API để suy ra kiểm tra chấp nhận, nhưng kiểm tra từng route và tác dụng phụ theo hợp đồng. Từ chối không tiết lộ body đơn.

Exercise/solution: Set ownership false with identity true; expect 403 and no body.

Bài tập/lời giải: Đặt quyền sở hữu false với danh tính true; kỳ vọng 403 và không body.

### 277 — Rate limiting and abuse resistance

A fictional quota allows three actions per account in a fixed window. Test the threshold, isolation between identities and reset semantics with a fake clock. Do not send traffic to real services or infer capacity from this model.

Hạn ngạch giả lập cho phép ba thao tác mỗi tài khoản trong cửa sổ cố định. Kiểm tra ngưỡng, cô lập danh tính và reset bằng đồng hồ giả. Không gửi tải vào dịch vụ thật hay suy ra công suất từ mô hình.

Exercise/solution: A fourth action for A is denied while B still has its own quota.

Bài tập/lời giải: Thao tác thứ tư của A bị từ chối trong khi B vẫn có hạn ngạch riêng.

### 278 — Security headers and transport settings

A checkout deployment must meet its approved transport and header policy. Review HTTPS and response headers at the actual authorized boundary. A model compares configured expectations; it cannot verify TLS negotiation or proxy behavior.

Triển khai checkout phải đáp ứng chính sách transport và header đã phê duyệt. Review HTTPS và header response tại ranh giới thật được phép. Mô hình so sánh kỳ vọng cấu hình; không xác minh thương lượng TLS hay proxy.

Exercise/solution: Remove the approved cache-control value; flag the policy mismatch.

Bài tập/lời giải: Bỏ giá trị cache-control đã duyệt; đánh dấu lệch chính sách.

### 279 — Security defect evidence and remediation validation

A retest after an access-control defect fix needs positive and negative results on the same build. Record authorized fixture, build identity, status, body absence and side effects; retest the original failing condition plus legitimate access. Missing evidence is inconclusive.

Retest sau sửa lỗi kiểm soát truy cập cần kết quả dương và âm trên cùng build. Ghi fixture được phép, build, trạng thái, body vắng mặt và tác dụng phụ; retest ca lỗi gốc cùng truy cập hợp lệ. Thiếu bằng chứng là chưa kết luận.

Exercise/solution: Change the positive control to missing: the defect cannot be accepted as fixed.

Bài tập/lời giải: Đổi kiểm tra dương thành thiếu: chưa chấp nhận lỗi đã sửa.

### 280 — Security quality gate and responsible disclosure

Release review has an unresolved high-impact access-control gap. A security gate needs scoped evidence and explicit risk ownership. Do not contact external targets or disclose sensitive evidence; follow the authorized reporting process.

Review phát hành còn khoảng trống kiểm soát truy cập tác động cao. Cổng bảo mật cần bằng chứng có phạm vi và người chịu trách nhiệm rủi ro rõ ràng. Không liên hệ đích ngoài hoặc tiết lộ bằng chứng nhạy cảm; tuân thủ quy trình báo cáo được phép.

Exercise/solution: With unresolved blocking risk, return blocked even when regression passes.

Bài tập/lời giải: Khi còn rủi ro chặn, trả blocked dù regression đạt.

### 431 — Threat modeling workshop

The team revisits checkout threats after introducing a delivery address service. Use a data-flow model and assign each threat a prevention check, detection evidence and owner. Revisit newly crossed boundaries during change review.

Nhóm xem lại mối đe dọa checkout sau khi thêm dịch vụ địa chỉ giao hàng. Dùng mô hình luồng dữ liệu và gán mỗi mối đe dọa kiểm tra phòng ngừa, bằng chứng phát hiện và người phụ trách. Xem lại ranh giới mới khi review thay đổi.

Exercise/solution: Add an address-service boundary without an owner: mark it unresolved.

Bài tập/lời giải: Thêm ranh giới dịch vụ địa chỉ thiếu người phụ trách: đánh dấu chưa giải quyết.

### 432 — Authorization matrix design

A support agent can view an order within their assigned tenant but not change it. Build role × action × tenant decisions and check no data or mutation on denial. Reuse the existing authorization-matrix companion for broader negative coverage.

Nhân viên hỗ trợ có thể xem đơn trong tenant được giao nhưng không sửa. Lập quyết định role × thao tác × tenant và kiểm tra không dữ liệu hay thay đổi khi từ chối. Tái sử dụng mẫu ma trận phân quyền hiện có cho ca âm rộng hơn.

Exercise/solution: Change the tenant to B for an agent assigned A: expect a denied view.

Bài tập/lời giải: Đổi tenant thành B với agent được giao A: kỳ vọng từ chối xem.

### 433 — Session fixation defenses

An anonymous session is replaced when a fictional login succeeds. A new authenticated session identifier must replace the previous identifier under the configured policy; old authority is revoked. Use synthetic IDs and do not expose real tokens.

Phiên ẩn danh được thay khi đăng nhập giả lập thành công. Định danh phiên xác thực mới cần thay định danh trước theo chính sách; thẩm quyền cũ được thu hồi. Dùng ID giả lập và không lộ token thật.

Exercise/solution: After sign-in assert the anonymous synthetic identifier is no longer accepted.

Bài tập/lời giải: Sau đăng nhập xác thực ID ẩn danh giả lập không còn được chấp nhận.

### 434 — Password reset abuse cases

The reset workflow must not reveal whether a synthetic account exists. Define generic response shape and single-use expiry under the approved contract. Timing behavior requires separately designed authorized measurement, not conclusions from this model.

Quy trình reset không tiết lộ tài khoản giả lập có tồn tại hay không. Định nghĩa response chung và hết hạn dùng một lần theo hợp đồng. Hành vi thời gian cần đo riêng được phép, không kết luận từ mô hình.

Exercise/solution: Consume the reset record and confirm a second use fails.

Bài tập/lời giải: Dùng bản ghi reset và xác nhận lần hai thất bại.

### 435 — JWT validation boundaries

A trusted token validation adapter returns claims only after cryptographic verification. Check required issuer, audience, expiry and verified signature before relying on claims. This is a claim-policy model, not JWT parsing or cryptography; use vetted libraries for production.

Adapter xác thực token tin cậy chỉ trả claims sau xác minh mật mã. Kiểm tra issuer, audience, expiry và chữ ký đã xác minh trước khi tin claims. Đây là mô hình chính sách claims, không phân tích JWT hay mật mã; dùng thư viện đã kiểm định cho sản xuất.

Exercise/solution: Change audience while keeping other synthetic inputs valid; reject.

Bài tập/lời giải: Đổi audience trong khi đầu vào giả lập khác hợp lệ; từ chối.

### 436 — OAuth scope verification

A client with read-only scope requests an order write. Check exact scope membership rather than ambiguous substring matching, and independently verify resource ownership. A scope is not a replacement for authorization.

Client scope chỉ đọc yêu cầu ghi đơn. Kiểm tra thành viên scope chính xác thay vì so chuỗi con mơ hồ, và xác minh quyền sở hữu riêng. Scope không thay phân quyền.

Exercise/solution: A scope named orders:read-extra does not grant orders:read.

Bài tập/lời giải: Scope tên orders:read-extra không cấp orders:read.

### 437 — SSRF defensive testing

A server-side integration can call only named, approved destination services. Use a fixed service allowlist and deny unrecognized destinations. Real enforcement also needs validated resolution, redirect handling and network egress policy. The sample never resolves or fetches a URL.

Tích hợp phía máy chủ chỉ gọi dịch vụ đích đã duyệt theo tên. Dùng danh sách dịch vụ đích cố định và từ chối đích lạ. Thực thi thật còn cần xác thực phân giải, redirect và chính sách egress. Mẫu không phân giải hay tải URL.

Exercise/solution: An unknown service identifier must be denied before an outbound adapter is called.

Bài tập/lời giải: ID dịch vụ lạ phải bị từ chối trước khi gọi adapter đi ra.

### 438 — File upload security

A fictional file upload accepts only approved MIME/type evidence and a bounded byte size. Check metadata, actual validated format and size, then store in an isolated non-executable location with generated identifiers. The model does not parse or serve a real file.

Tải tệp giả lập chỉ chấp nhận bằng chứng định dạng đã duyệt và kích thước giới hạn. Kiểm tra metadata, định dạng thực đã xác thực và kích thước, lưu nơi cô lập không thực thi với ID được tạo. Mô hình không phân tích hay phục vụ tệp thật.

Exercise/solution: A declared allowed MIME with validated format unknown must be rejected.

Bài tập/lời giải: MIME khai báo hợp lệ nhưng định dạng xác thực không rõ phải bị từ chối.

### 439 — CORS policy validation

A browser integration is approved for one exact origin. Compare the exact origin to an explicit allowlist. CORS controls browser sharing; it does not replace server authentication or authorization. Actual preflight/response headers require browser verification.

Tích hợp trình duyệt được duyệt cho một origin chính xác. So sánh origin chính xác với danh sách rõ ràng. CORS kiểm soát chia sẻ của trình duyệt; không thay xác thực hay phân quyền máy chủ. Header preflight/response thật cần xác minh trình duyệt.

Exercise/solution: An unlisted origin is denied; do not reflect arbitrary origin values.

Bài tập/lời giải: Origin không có trong danh sách bị từ chối; không phản chiếu tùy ý.

### 440 — Content security policy testing

A release requires the approved Content Security Policy configuration for checkout. Compare actual response policy against approved directives and review report-only versus enforced mode. Browser behavior and contextual mitigations require authorized integration tests; this sample only checks configuration.

Bản phát hành yêu cầu cấu hình CSP đã duyệt cho checkout. So sánh chính sách response thực với directive đã duyệt và review chế độ report-only so với áp dụng. Hành vi trình duyệt cần kiểm thử tích hợp được phép; mẫu chỉ kiểm cấu hình.

Exercise/solution: Change mode to report-only: do not count it as enforced.

Bài tập/lời giải: Đổi chế độ report-only: không tính là đã áp dụng.

### 441 — Dependency vulnerability triage

Dependency inventory contains a flagged library used in a reachable checkout component. Triage findings using actual version, applicability, reachability, evidence, remediation and owner. A reported finding is not automatically exploitable; unknown reachability needs review.

Inventory phụ thuộc có thư viện bị cảnh báo trong thành phần checkout có thể tiếp cận. Phân loại phát hiện theo phiên bản, áp dụng, khả năng tiếp cận, bằng chứng, sửa và người phụ trách. Cảnh báo không tự động có thể khai thác; chưa rõ cần review.

Exercise/solution: Mark reachability unknown; retain it for investigation rather than dismissing.

Bài tập/lời giải: Đánh dấu khả năng tiếp cận chưa rõ; giữ để điều tra thay bỏ qua.

### 442 — SAST findings validation

Static analysis reports a source-to-sink concern in an order component. Review the relevant source revision, data flow, validation and sink context; assign a defensible disposition and retest fixed code. Never label an unreviewed finding false positive.

Phân tích tĩnh báo lo ngại source-to-sink trong thành phần đơn hàng. Review revision nguồn, luồng dữ liệu, xác thực và ngữ cảnh sink; gán kết luận có căn cứ và retest mã sửa. Không gắn false positive khi chưa review.

Exercise/solution: Remove review evidence: the disposition remains pending.

Bài tập/lời giải: Bỏ bằng chứng review: kết luận vẫn chờ xử lý.

### 443 — DAST safe test planning

A dynamic test run needs written scope and a stop rule before starting. Approve only an isolated local target, bounded operations, stop conditions and owner. This exercise does not run a scanner or transmit traffic.

Lần chạy kiểm thử động cần phạm vi bằng văn bản và quy tắc dừng trước khi bắt đầu. Chỉ duyệt đích cô lập cục bộ, thao tác giới hạn, điều kiện dừng và người phụ trách. Bài này không chạy scanner hoặc truyền tải.

Exercise/solution: Remove the stop rule or written approval: the run must remain blocked.

Bài tập/lời giải: Bỏ quy tắc dừng hoặc phê duyệt văn bản: lần chạy vẫn bị chặn.

### 444 — Security regression suite

Regression includes legitimate reads, denied ownership, input validation and redacted evidence. Keep stable positive and negative controls, classify environment failures and require the security invariant even when the overall test pass rate is high.

Regression gồm đọc hợp lệ, từ chối quyền sở hữu, xác thực đầu vào và bằng chứng đã che. Giữ kiểm tra dương/âm ổn định, phân loại lỗi môi trường và yêu cầu invariant bảo mật ngay cả khi tỷ lệ đạt cao.

Exercise/solution: Mark privacy check inconclusive; release regression is not complete.

Bài tập/lời giải: Đánh dấu kiểm tra riêng tư chưa kết luận; regression phát hành chưa đủ.

### 445 — Security program capstone

A combined release gate includes security and accessibility evidence for the fictional checkout. Join the threat inventory, authorization and privacy checks with keyboard, screen reader and visual evidence. Escalate unresolved blockers to the release owner; do not claim certification from local models.

Cổng phát hành kết hợp bằng chứng bảo mật và trợ năng cho checkout giả lập. Kết hợp inventory đe dọa, kiểm tra phân quyền và riêng tư với bằng chứng bàn phím, trình đọc màn hình và hình ảnh. Chuyển lỗi chặn chưa giải quyết cho người phụ trách; không tuyên bố chứng nhận từ mô hình cục bộ.

Exercise/solution: Remove screen-reader evidence: the release remains inconclusive even when security checks pass.

Bài tập/lời giải: Bỏ bằng chứng trình đọc màn hình: phát hành vẫn chưa kết luận dù kiểm tra bảo mật đạt.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`lab-100.mjs`](lab-100.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-101.mjs`](lab-101.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-102.mjs`](lab-102.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-266.mjs`](lab-266.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-267.mjs`](lab-267.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-268.mjs`](lab-268.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-269.mjs`](lab-269.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-270.mjs`](lab-270.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-271.mjs`](lab-271.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-272.mjs`](lab-272.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-273.mjs`](lab-273.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-274.mjs`](lab-274.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-275.mjs`](lab-275.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-276.mjs`](lab-276.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-277.mjs`](lab-277.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-278.mjs`](lab-278.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-279.mjs`](lab-279.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-280.mjs`](lab-280.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-431.mjs`](lab-431.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-432.mjs`](lab-432.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-433.mjs`](lab-433.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-434.mjs`](lab-434.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-435.mjs`](lab-435.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-436.mjs`](lab-436.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-437.mjs`](lab-437.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-438.mjs`](lab-438.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-439.mjs`](lab-439.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-440.mjs`](lab-440.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-441.mjs`](lab-441.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-442.mjs`](lab-442.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-443.mjs`](lab-443.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-444.mjs`](lab-444.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-445.mjs`](lab-445.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-96.mjs`](lab-96.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-97.mjs`](lab-97.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-98.mjs`](lab-98.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-99.mjs`](lab-99.mjs) — Source or reference / Mã hoặc tài liệu.
<!-- sample-project-files:end -->
