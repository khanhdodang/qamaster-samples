# QA Masterclass — Accessibility checkout labs

Node.js 22+; standard library only. Run a specific sample with `node lab-386.mjs` or all with `for f in lab-*.mjs; do node "$f" || exit 1; done`. Each successful program prints PASS plus its canonical lecture ID; assertion failure exits nonzero. No network calls, credentials, real data or production targets.

Dùng Node.js 22 trở lên, chỉ thư viện chuẩn. Chạy tệp theo ID bài học hoặc toàn bộ bằng lệnh trên. Chương trình thành công in PASS cùng ID; assertion thất bại trả mã khác không. Không dùng mạng, thông tin xác thực, dữ liệu thật hay đích sản xuất.

These programs check deterministic synthetic decisions and evidence; they are not actual application scanning or certification.
Các chương trình chỉ kiểm tra quyết định và bằng chứng giả lập xác định; không quét ứng dụng thật hay chứng nhận.

Open checkout.html directly in a local browser. Use Tab/Shift+Tab, Enter, Escape, zoom/reflow, actual accessibility-tree inspection, and your own screen reader. Complete the task with fictional input and record the actual role/name/announcement; these steps are manual and the Node outputs do not establish those results.

Mở checkout.html trực tiếp trong trình duyệt cục bộ. Dùng Tab/Shift+Tab, Enter, Escape, zoom/reflow, kiểm tra cây trợ năng và trình đọc màn hình của bạn. Hoàn tất nhiệm vụ với dữ liệu hư cấu và ghi vai trò/tên/lời đọc thực tế; kết quả Node không chứng minh các bước thủ công.

## Labs and worked variations

### 386 — Accessibility principles and user impact

A customer with low vision must identify the total; a keyboard-only customer must complete checkout. WCAG organizes accessibility into perceivable, operable, understandable and robust. Trace evidence for each relevant user task, not merely the number of automated findings.

Khách hàng thị lực kém cần đọc tổng tiền; khách chỉ dùng bàn phím cần hoàn tất thanh toán. WCAG tổ chức khả năng tiếp cận theo bốn nguyên tắc có thể cảm nhận, thao tác, hiểu và tương thích. Đối chiếu bằng chứng cho từng tác vụ, không chỉ số lỗi tự động.

Exercise/solution: Remove the keyboard evidence: the gate must remain incomplete.

Bài tập/lời giải: Bỏ bằng chứng bàn phím: cổng đánh giá phải chưa hoàn tất.

### 387 — Semantic HTML and accessible roles

The checkout fixture uses a native button instead of a styled div. Native button semantics supply the role and keyboard activation. Verify accessibility-tree role and Enter/Space activation manually; markup presence alone is not sufficient.

Fixture thanh toán dùng nút HTML gốc thay vì div được tạo kiểu. Nút gốc cung cấp vai trò và kích hoạt bằng bàn phím. Kiểm tra vai trò trong cây trợ năng và Enter/Space thủ công; chỉ có markup là chưa đủ.

Exercise/solution: Change the fixture element to div: the model reports a missing native control; inspect actual keyboard behavior separately.

Bài tập/lời giải: Đổi phần tử fixture thành div: mô hình báo thiếu điều khiển gốc; kiểm tra bàn phím thực tế riêng.

### 388 — Accessible names and descriptions

An icon-only Remove button must announce the item affected. Accessible name identifies a control; description adds context. Use a visible label when possible. Confirm the computed name with browser tools and a screen reader.

Nút Xóa chỉ có biểu tượng phải thông báo sản phẩm bị ảnh hưởng. Tên trợ năng xác định điều khiển; mô tả bổ sung ngữ cảnh. Ưu tiên nhãn hiển thị. Xác minh tên đã tính bằng công cụ trình duyệt và trình đọc màn hình.

Exercise/solution: Remove the item suffix; the expected name for the book is missing.

Bài tập/lời giải: Bỏ tên sản phẩm; tên kỳ vọng của sách bị thiếu.

### 389 — Keyboard navigation and focus order

A learner tabs through the shipping form and submits without a mouse. Record actual focus in order, reverse with Shift+Tab, and verify visible focus and keyboard activation. A model cannot observe the browser focus ring.

Người học dùng Tab qua biểu mẫu giao hàng và gửi không cần chuột. Ghi nhận thứ tự focus thật, quay ngược bằng Shift+Tab và kiểm tra dấu focus cùng thao tác bàn phím. Mô hình không quan sát được viền focus thật.

Exercise/solution: Insert an unexpected hidden element in the observed sequence; the sequence comparison must fail.

Bài tập/lời giải: Chèn phần tử ẩn ngoài dự kiến vào chuỗi quan sát; so sánh chuỗi phải thất bại.

### 390 — Focus management after navigation

After opening a shipping dialog, focus starts inside it and returns to the invoking control on close. Modal focus management needs an initial logical target, contained navigation and dismissal. Test Escape, button close, and return target; actual platform behavior requires manual testing.

Sau khi mở hộp thoại giao hàng, focus bắt đầu bên trong và trở về điều khiển gọi khi đóng. Quản lý focus modal cần đích ban đầu hợp lý, điều hướng trong hộp thoại và đóng. Kiểm tra Escape, nút đóng và đích trở lại; hành vi nền tảng cần thử thủ công.

Exercise/solution: Model closing to document body instead of edit-shipping; reject the trace.

Bài tập/lời giải: Mô hình đóng về body thay edit-shipping; từ chối chuỗi sự kiện.

### 391 — Screen-reader testing workflow

The order confirmation page must announce its heading and a meaningful confirmation status. Run a screen reader on the local fixture: navigate by headings, forms and buttons, then listen to status changes. Capture expected text and actual announcement, never infer it from markup.

Trang xác nhận đơn hàng phải đọc tiêu đề và trạng thái xác nhận có nghĩa. Chạy trình đọc màn hình với fixture cục bộ: điều hướng theo tiêu đề, biểu mẫu và nút, rồi nghe thay đổi trạng thái. Ghi lời đọc kỳ vọng và thực tế, không suy từ markup.

Exercise/solution: Change observed confirmation to empty: mark manual evidence incomplete.

Bài tập/lời giải: Đổi lời xác nhận quan sát thành rỗng: đánh dấu bằng chứng thủ công chưa đủ.

### 392 — Color contrast and non-color cues

Normal-sized price text uses a pale gray foreground on white. WCAG 2.2 AA contrast for normal text is 4.5:1; large text has a 3:1 threshold subject to its definition and exceptions. Verify actual colors and also provide a text cue for error states.

Giá có cỡ chữ thường dùng màu xám nhạt trên nền trắng. WCAG 2.2 AA yêu cầu tương phản chữ thường 4,5:1; chữ lớn có ngưỡng 3:1 theo định nghĩa và ngoại lệ. Xác minh màu thực tế và thêm dấu hiệu bằng chữ cho lỗi.

Exercise/solution: Compare #777777 against white: the ratio is below 4.5, so normal text fails this criterion.

Bài tập/lời giải: So sánh #777777 với trắng: tỷ lệ dưới 4,5 nên chữ thường không đạt tiêu chí này.

### 393 — Text scaling and reflow

Checkout is viewed at 320 CSS pixels and enlarged text. WCAG reflow evaluates content without two-dimensional scrolling at the relevant narrow width, with exceptions for content requiring two-dimensional layout. Inspect clipping, wrapping and usable controls on a real browser/device.

Trang thanh toán được xem ở 320 CSS pixel và chữ phóng to. WCAG reflow đánh giá nội dung không cần cuộn hai chiều ở chiều rộng hẹp phù hợp, trừ nội dung cần bố cục hai chiều. Kiểm tra cắt chữ, xuống dòng và điều khiển trên trình duyệt/thiết bị thật.

Exercise/solution: Make the modeled document width 400 at viewport 320: flag horizontal overflow.

Bài tập/lời giải: Đặt chiều rộng tài liệu mô hình 400 tại viewport 320: đánh dấu tràn ngang.

### 394 — Accessible forms and error association

An invalid address field gets an explicit error and a label still visible. Associate label with control and error with field; announce validation without relying on color. Verify focus behavior, text content and correction in the actual form.

Trường địa chỉ không hợp lệ có lỗi rõ ràng và nhãn vẫn hiển thị. Liên kết nhãn với điều khiển và lỗi với trường; thông báo xác thực không chỉ dựa màu. Xác minh focus, nội dung và sửa lỗi trên form thật.

Exercise/solution: Point the error association at a missing ID: fail the model check.

Bài tập/lời giải: Trỏ liên kết lỗi tới ID không tồn tại: kiểm tra mô hình thất bại.

### 395 — Mobile accessibility and touch targets

Adjacent mobile checkout controls are too small and hard to select. WCAG 2.2 target size minimum is 24 by 24 CSS pixels with defined exceptions, including spacing. Platform touch guidance can be larger and uses different units. Measure actual bounds and spacing; do not equate CSS pixels with Android dp.

Các điều khiển thanh toán di động liền kề quá nhỏ và khó chọn. WCAG 2.2 quy định kích thước đích tối thiểu 24 x 24 CSS pixel có ngoại lệ về khoảng cách. Hướng dẫn nền tảng có thể lớn hơn và dùng đơn vị khác. Đo kích thước và khoảng cách thực tế; không đồng nhất CSS pixel với dp Android.

Exercise/solution: Record a 20×20 control with no applicable exception; mark it for remediation.

Bài tập/lời giải: Ghi điều khiển 20×20 không có ngoại lệ phù hợp; đánh dấu sửa lỗi.

### 396 — axe-core automated checks

An automated accessibility scan reports no violations, but keyboard evidence is missing. Automated checks detect selected machine-testable conditions. Review each finding and retain manual checks for names, reading order, keyboard, reflow and announcements. Do not equate a clean scan with conformance.

Quét trợ năng tự động không báo lỗi nhưng thiếu bằng chứng bàn phím. Kiểm tra tự động phát hiện một số điều kiện có thể kiểm bằng máy. Review từng lỗi và giữ kiểm tra thủ công về tên, thứ tự đọc, bàn phím, reflow và lời đọc. Không coi quét sạch là đạt chuẩn.

Exercise/solution: Add a reviewed violation with unresolved status: the gate remains blocked.

Bài tập/lời giải: Thêm vi phạm chưa xử lý đã review: cổng vẫn bị chặn.

### 397 — Playwright accessibility snapshots

An accessibility snapshot records a heading and submit button for checkout. Compare semantic roles and names, not unstable rendering details. Snapshots can detect regressions in exposed semantics but not full interaction or spoken output. Use real Playwright ARIA snapshot testing where supported.

Snapshot trợ năng ghi nhận tiêu đề và nút gửi của trang thanh toán. So sánh vai trò và tên ngữ nghĩa, không dùng chi tiết hiển thị không ổn định. Snapshot phát hiện hồi quy ngữ nghĩa nhưng không chứng minh tương tác hay lời đọc. Dùng ARIA snapshot của Playwright ở môi trường hỗ trợ.

Exercise/solution: Change the button name to empty; the semantic comparison fails.

Bài tập/lời giải: Đổi tên nút thành rỗng; so sánh ngữ nghĩa thất bại.

### 398 — Usability study task design

A participant must find a book and complete a fictional purchase without assistance. Use a neutral task prompt, obtain consent, define completion and record barriers without real personal information. Do not turn observations from a small sample into population claims.

Người tham gia cần tìm sách và hoàn tất mua giả lập không cần trợ giúp. Dùng nhiệm vụ trung lập, xin đồng ý, định nghĩa hoàn thành và ghi trở ngại không dùng dữ liệu cá nhân thật. Không suy rộng từ mẫu nhỏ ra dân số.

Exercise/solution: Add a participant who completed only with assistance; report the separate outcome instead of counting independent success.

Bài tập/lời giải: Thêm người hoàn thành nhờ hỗ trợ; báo kết quả riêng thay tính thành công độc lập.

### 399 — Accessibility defect prioritization

A blocked keyboard checkout prevents purchase while a redundant description adds noise. Prioritize defects by blocked task, affected users and workaround. Record normative criterion if applicable, reproduction steps, observed behavior and retest, rather than treating all violations equally.

Thanh toán bị chặn bằng bàn phím ngăn mua hàng, còn mô tả trùng làm tăng nhiễu. Ưu tiên lỗi theo tác vụ bị chặn, người dùng bị ảnh hưởng và đường thay thế. Ghi tiêu chí nếu phù hợp, bước tái hiện, hành vi và retest thay vì coi mọi lỗi ngang nhau.

Exercise/solution: Add a second no-workaround purchase blocker: both require release-owner attention.

Bài tập/lời giải: Thêm lỗi chặn mua không có cách thay thế: cả hai cần người phụ trách phát hành xử lý.

### 400 — Accessibility capstone and limitations

A checkout release has keyboard, screen reader, visual and automated evidence but one unresolved checkout blocker. A capstone release decision combines actual findings across user tasks and platforms. Missing evidence is inconclusive; an unresolved blocker is not overridden by automated pass counts.

Bản phát hành thanh toán có bằng chứng bàn phím, trình đọc màn hình, hình ảnh và tự động nhưng còn lỗi chặn checkout. Quyết định tổng kết kết hợp phát hiện thực tế giữa tác vụ và nền tảng. Thiếu bằng chứng là chưa kết luận; lỗi chặn chưa xử lý không bị điểm tự động lấn át.

Exercise/solution: Resolve the blocker and add actual verification for every required manual task; only then pass the modeled gate.

Bài tập/lời giải: Sửa lỗi chặn và thêm kiểm chứng thật cho mọi tác vụ thủ công; chỉ khi đó mô hình đạt.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`checkout.html`](checkout.html) — Fixture or asset / Fixture hoặc tài nguyên.
- [`lab-386.mjs`](lab-386.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-387.mjs`](lab-387.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-388.mjs`](lab-388.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-389.mjs`](lab-389.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-390.mjs`](lab-390.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-391.mjs`](lab-391.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-392.mjs`](lab-392.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-393.mjs`](lab-393.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-394.mjs`](lab-394.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-395.mjs`](lab-395.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-396.mjs`](lab-396.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-397.mjs`](lab-397.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-398.mjs`](lab-398.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-399.mjs`](lab-399.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-400.mjs`](lab-400.mjs) — Source or reference / Mã hoặc tài liệu.
<!-- sample-project-files:end -->
