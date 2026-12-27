# Accessible form error recovery / Phục hồi lỗi biểu mẫu có khả năng tiếp cận

Canonical lesson **1002 — Test actionable form error recovery and preserved input**. This original local browser companion goes beyond the existing pure predicate model; it tests real DOM focus, keyboard interactions, programmatic label/description associations, corrections, preserved input and status text, including negative controls. It is not a claim of WCAG conformance or screen-reader output.

Bài chuẩn **1002 — Kiểm thử phục hồi lỗi biểu mẫu có hướng dẫn và giữ dữ liệu nhập**. Bài bổ trợ trình duyệt cục bộ nguyên bản mở rộng mô hình predicate thuần; kiểm focus DOM thực, bàn phím, liên kết nhãn/mô tả, sửa lỗi, giữ dữ liệu và nội dung trạng thái, có đối chứng lỗi. Không tuyên bố đạt chuẩn WCAG hoặc đã kiểm lời đọc trình đọc màn hình.

![Workflow: submit, focus summary, correct individual errors, retain data, submit again](flow.svg)

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`flow.svg`](flow.svg) — Fixture or asset / Fixture hoặc tài nguyên.
- [`form.html`](form.html) — Fixture or asset / Fixture hoặc tài nguyên.
- [`form.test.mjs`](form.test.mjs) — Test / Kiểm thử.
- [`package.json`](package.json) — Configuration / Cấu hình.
<!-- sample-project-files:end -->

## English

**Learning objectives (35–45 min):** experience a keyboard-only form recovery; verify one label and two independent error associations; focus an error summary after invalid submission without moving focus during editing; preserve an optional note; distinguish browser automation and manual assistive-technology evidence.

### Setup

Open `form.html` in an approved local browser. No server, credentials or personal data; no real checkout. All interactions work offline. For automated tests, use Node.js 22+ and install the locked Playwright and compatible Chromium once:

```sh
npm ci
npx playwright install chromium
npm test
```

If a compatible installed Chromium is available, you can set `CHROMIUM_PATH` to its executable and omit the browser download. POSIX example: `CHROMIUM_PATH=/path/to/chromium npm test`; PowerShell: `$env:CHROMIUM_PATH="C:\path\chromium.exe"; npm test`. Replace the placeholder with the actual executable. Tests use the local HTML content and abort external page requests. No browser or package downloads are needed once prepared.

### Guided keyboard lab (15 min)

1. Press Tab from the page. The expected sequence: Email address → Quantity → Delivery note → Check order. Press Shift+Tab to reverse. Each field has a visible label; a hint describes its input. No error should appear before first submission.
2. Type `broken`, `0`, and optional note `Fictional note`. Tab to Check order and press Enter. The error summary receives focus. Expect two specific error messages and a visible focus outline, not just red borders.
3. Press Tab once to enter the first summary link; press Enter. Focus moves to Email address. Inspect the input in browser developer tools: `aria-invalid="true"`, `aria-describedby="email-hint email-error"`, with both target IDs present and the error visible. Check Quantity has its own hint/error IDs. Confirm no label has disappeared.
4. Correct email to `learner@example.test`. Focus stays on Email address, its error is removed and `aria-describedby` retains just the hint. Quantity remains invalid and the note unchanged. Inspect that the summary now has one link.
5. Activate Quantity's summary link. Type `2`. The summary hides, focus stays in Quantity and the note still reads `Fictional note`. Tab to Check order and press Enter. A status message says “Practice order checked. Nothing was sent.” No form data is sent. Change quantity to `1.5`: success status clears and quantity error returns.
6. Narrow the browser to 320 CSS pixels (or use its responsive inspector). Check summary links, visible focus, text and the note can be reached without unintended horizontal scrolling. Repeat at increased text size. Record any actual clipping; a 320px automated assertion is not all reflow coverage.
7. If you use an approved screen reader, repeat the invalid and corrected path. Record actual spoken summary, label, hint/error, and result status (screen reader/browser/version). Differences matter: the automated tests neither listen to speech nor assert actual announcements.

### Automated exercise and teacher solution (15 min)

Run `npm test`; seven named tests must pass: initial semantics and keyboard order, invalid submit summary focus/links, progressive correction/retained input, quantity boundary values, two deliberately broken variants, and a 320px viewport check.

**Exercise A (negative, associations):** in a temporary copy of form.html change `rule.hint+' '+rule.error` to `rule.hint+' missing-id'`. Re-open the invalid form; the actual error is visible but not connected to the field. Restore the file. The test suite's negative control automatically makes this exact mutation and expects the scoped assertion to fail.  
**Solution:** use the correct per-field hint and error ID, preserve the hint, remove only the invalid association when corrected. Do not hide error text or duplicate IDs.

**Exercise B (negative, focus):** remove `summary.focus()` in a temporary copy. An invalid keyboard submit should leave focus on Check order instead of the summary; inspect and write actual focus. The second negative-control test deliberately reproduces this condition and verifies the focus assertion catches it. Restore the original.  
**Solution:** focus the named summary only on invalid submit; link each error directly to its input. Don't move focus during every keystroke or use an assertive live region repeatedly.

**Exercise C (preservation):** change note to `Leave at desk`, correct only Quantity and verify Email still invalid and the note is preserved. Then correct Email and resubmit.  
**Solution:** after partial correction one error remains; correcting email removes the last association, and the note stays unchanged. Add a test if you want to practice automation. Do not reset all values on validation error.

### Quiz, answers and homework (5 min)

- Why doesn't color alone communicate an error? Answer: the message must identify the field and explain what to change with text and appropriate programmatic association.
- Why use a keyboard-accessible error summary link? Answer: a keyboard user can locate the problem and move directly to the field.
- Does a green Playwright run verify screen-reader announcements or WCAG conformance? Answer: no; only the listed browser contracts were checked, with separate manual testing needed.
- Homework: design an accessible recovery path for a fictional postal-code form. Write expected label, hint, error text, linked ID, focus target and preserved fields. Add an independent test for the missing error ID.

**Troubleshooting:** confirm Playwright version, executable and current folder; no production form submission. If tests fail, inspect the active element, accessible role/name, ID references and values. Keep intentional test mutations isolated and restore the original. This fixture's email pattern and quantity rules are illustrative, not production validation. Consider WCAG 2.2 criteria 3.3.1 (Error Identification) and 3.3.3 (Error Suggestion), and keyboard/focus criteria with their scope and exceptions; assess relevant criteria independently. A single test fixture cannot prove conformance.

## Tiếng Việt

**Mục tiêu (35–45 phút):** trải nghiệm sửa lỗi chỉ bằng bàn phím; xác minh nhãn và hai liên kết lỗi riêng; chuyển focus vào tóm tắt khi gửi sai nhưng không cướp focus lúc nhập; giữ ghi chú tùy chọn; phân biệt tự động trình duyệt và bằng chứng công nghệ hỗ trợ thủ công.

### Cài đặt

Mở `form.html` bằng trình duyệt cục bộ được phép. Không máy chủ, thông tin xác thực, dữ liệu cá nhân hay thanh toán thật. Tương tác ngoại tuyến. Để chạy tự động, dùng Node.js 22+ rồi cài Playwright đã khóa và Chromium tương thích một lần:

```sh
npm ci
npx playwright install chromium
npm test
```

Nếu đã có Chromium tương thích, đặt `CHROMIUM_PATH` tới tệp thực thi và bỏ bước tải browser. Ví dụ POSIX: `CHROMIUM_PATH=/path/to/chromium npm test`; PowerShell: đặt `$env:CHROMIUM_PATH` tới đường dẫn rồi chạy `npm test`. Thay đường dẫn mẫu bằng tệp thật. Test dùng HTML cục bộ và hủy request ra ngoài; sau chuẩn bị không cần tải thêm.

### Bài thực hành bàn phím (15 phút)

1. Nhấn Tab từ trang. Thứ tự kỳ vọng: Email address → Quantity → Delivery note → Check order. Dùng Shift+Tab để quay ngược. Mỗi trường có nhãn hiển thị; hint giải thích dữ liệu. Chưa có lỗi trước lần gửi đầu.
2. Nhập `broken`, `0` và ghi chú tùy chọn `Fictional note`. Tab tới Check order, Enter. Focus chuyển vào tóm tắt lỗi. Hai thông báo cụ thể và viền focus hiển thị; không chỉ có viền đỏ.
3. Tab một lần vào liên kết tóm tắt đầu; Enter. Focus tới Email address. Dùng Developer Tools kiểm tra input: `aria-invalid="true"`, `aria-describedby="email-hint email-error"`, cả hai ID đích tồn tại và lỗi hiển thị. Quantity có ID hint/lỗi riêng. Không nhãn nào biến mất.
4. Sửa email thành `learner@example.test`. Focus ở Email address, lỗi trường được bỏ và `aria-describedby` chỉ còn hint. Quantity vẫn lỗi, ghi chú giữ nguyên; tóm tắt còn một liên kết.
5. Kích hoạt liên kết Quantity, nhập `2`. Tóm tắt ẩn, focus vẫn ở Quantity, ghi chú còn `Fictional note`. Tab đến Check order, Enter. Trạng thái “Practice order checked. Nothing was sent.” (Đã kiểm tra đơn luyện tập, không gửi gì). Sửa quantity thành `1.5`: trạng thái thành công bị xóa, lỗi quantity quay lại.
6. Thu hẹp trình duyệt tới 320 CSS pixel (hoặc công cụ responsive). Kiểm liên kết tóm tắt, focus, chữ, ghi chú đều tiếp cận được mà không cuộn ngang ngoài ý. Lặp lại với chữ lớn. Ghi hiện tượng cắt thực tế; assertion 320px không phủ mọi tình huống reflow.
7. Nếu có trình đọc màn hình được phép, lặp lại luồng sai và sửa. Ghi lời đọc thật của tóm tắt, nhãn, hint/lỗi và trạng thái, kèm phiên bản browser/AT. Không suy đoán: test tự động không nghe lời đọc hay kiểm thông báo thật.

### Bài tập tự động và lời giải giáo viên (15 phút)

Chạy `npm test`; bảy test có tên phải đạt: semantics/thứ tự bàn phím, gửi sai chuyển focus và liên kết tóm tắt, sửa tiến dần/giữ input, giá trị biên quantity, hai biến thể cố ý lỗi, kiểm viewport 320px.

**A (âm tính, liên kết):** trong bản sao tạm form.html, đổi `rule.hint+' '+rule.error` thành `rule.hint+' missing-id'`. Mở form sai; lỗi hiển thị nhưng không liên kết với trường. Khôi phục file. Đối chứng âm tính trong suite thực hiện đúng thay đổi này và mong assertion phạm vi thất bại.  
**Lời giải:** dùng ID hint và lỗi đúng riêng mỗi trường; giữ hint, chỉ bỏ liên kết lỗi khi đã sửa. Không ẩn chữ lỗi hoặc trùng ID.

**B (âm tính, focus):** bỏ `summary.focus()` trong bản sao tạm. Gửi sai bằng bàn phím sẽ giữ focus ở Check order thay vì tóm tắt; kiểm tra và ghi focus thật. Đối chứng âm tính thứ hai tái hiện tình huống này và xác minh assertion focus phát hiện lỗi. Khôi phục bản gốc.  
**Lời giải:** focus tóm tắt có tên chỉ khi gửi sai; liên kết lỗi trỏ thẳng input. Không chuyển focus mỗi lần gõ hoặc dùng vùng live assertive lặp lại.

**C (giữ dữ liệu):** đổi ghi chú thành `Leave at desk`, chỉ sửa Quantity và xác minh Email vẫn lỗi, ghi chú vẫn còn. Sau đó sửa Email và gửi lại.  
**Lời giải:** sửa một phần còn một lỗi; sửa email bỏ liên kết lỗi cuối, ghi chú không đổi. Thêm test để luyện tự động. Không reset mọi giá trị khi sai xác thực.

### Quiz, đáp án và bài về nhà (5 phút)

- Vì sao màu sắc không đủ báo lỗi? Đáp án: thông báo phải nêu trường và cách sửa bằng chữ với liên kết chương trình phù hợp.
- Vì sao liên kết tóm tắt lỗi thao tác bàn phím? Đáp án: người chỉ dùng bàn phím tìm được lỗi và tới thẳng trường.
- Playwright xanh có xác minh lời đọc hoặc đạt WCAG? Đáp án: không; chỉ xác minh hợp đồng trình duyệt đã liệt kê, cần thử AT riêng.
- Bài về nhà: thiết kế luồng sửa lỗi tiếp cận được cho form mã bưu điện hư cấu; viết nhãn, hint, nội dung lỗi, ID liên kết, đích focus và trường giữ lại. Thêm test độc lập khi ID lỗi thiếu.

**Khắc phục:** kiểm phiên bản Playwright, tệp thực thi và thư mục; không gửi form production. Nếu test lỗi, kiểm active element, role/name, ID tham chiếu và giá trị. Cô lập sửa đổi cố ý rồi khôi phục file gốc. Mẫu email và quy tắc quantity chỉ minh họa, không xác thực production. Xem các tiêu chí WCAG 2.2 liên quan 3.3.1 (nhận diện lỗi), 3.3.3 (gợi ý sửa lỗi) và tiêu chí bàn phím/focus theo phạm vi và ngoại lệ; đánh giá từng tiêu chí riêng. Một fixture không chứng minh đạt chuẩn.

## Verification / Xác minh

Actual local execution: Node.js 24.24.0, Playwright 1.66.0, installed Chromium 158.0.8127.0 headless; seven of seven browser tests passed using exact HTML and test body with source supplied in memory and the installed local dependency. Both intentionally defective variants were detected. No real application, external network, native device, assistive technology speech, full accessibility audit or conformance test was executed. The locked package metadata is derived from the existing 1.66.0 verified repository lock; fresh dependency installation was not executed in this run.

Thực chạy cục bộ: Node.js 24.24.0, Playwright 1.66.0, Chromium 158.0.8127.0 cài sẵn headless; 7/7 test trình duyệt đạt với đúng HTML và thân test trong bộ nhớ dùng phụ thuộc cài sẵn. Hai biến thể cố ý lỗi đều bị phát hiện. Không chạy ứng dụng thật, mạng ngoài, thiết bị native, lời đọc AT, audit đầy đủ hay test đạt chuẩn. Metadata lock lấy từ lock 1.66.0 đã có trong repo; lượt này không cài mới phụ thuộc.
