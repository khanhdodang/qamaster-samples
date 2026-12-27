# BookCart mobile visual workbook / Sổ tay minh họa mobile

Original diagrams, **not screenshots**. / Sơ đồ gốc, **không phải ảnh chụp**. No native or cloud execution evidence is implied. / Không ngụ ý đã chạy native hay cloud.

Use the diagrams for canonical lessons 401 (architecture), 405–406 (offline/lifecycle), 409 (Appium session), and 414–415 (evidence). / Dùng sơ đồ cho các bài chính thức 401, 405–406, 409, 414–415.

- [Command path / Đường đi lệnh](command-path.svg): Appium server status does not prove a live device session. Use a local debug app and explicit UDID. / Trạng thái server không chứng minh phiên thiết bị hoạt động.
- [Checkout recovery / Phục hồi thanh toán](checkout-recovery.svg): simulated offline blocks checkout without losing the cart; restore then checkout. This is not proof of backend idempotency. / Offline giả lập khóa thanh toán nhưng giữ giỏ; phục hồi rồi thanh toán. Không chứng minh idempotency backend.
- [Inspector concept / Khái niệm Inspector](inspector.svg): illustration of screenshot, tree and attributes panes; names/layout are conceptual and not a capture of proprietary UI. / Minh họa ba vùng màn hình, cây và thuộc tính; không phải ảnh giao diện thật.
- [Evidence gate / Cổng bằng chứng](evidence-gate.svg): distinguish blocked session, failed assertion, and pass; missing required device evidence holds release. / Phân biệt phiên bị chặn, assertion lỗi, đạt; thiếu bằng chứng máy bắt buộc thì hoãn.

## Exercise / Bài tập

From this folder run `node --test workbook.test.mjs`. Predict the two primary rows' usage (75%), startup median (1600ms), and release decision when the iOS lane is not run (hold). Change the fixture to all required rows passed, add an assertion, then rerun. / Dự đoán độ dùng của hai hàng chính (75%), trung vị startup (1600ms) và quyết định khi iOS chưa chạy (hoãn). Đổi fixture sang mọi hàng bắt buộc đạt, thêm assertion rồi chạy lại.

For actual native labs, use [BookCart framework](../appium-framework/README.md) and [advanced capstone](../bookcart-capstone/README.md). Build the debug app, use an authorized emulator/simulator, verify actual results. Do not launch paid cloud sessions without approval. / Với lab native thật, dùng framework và đồ án, build debug, chỉ chọn emulator/simulator được phép, xác minh kết quả thật; không chạy cloud mất phí khi chưa duyệt.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`checkout-recovery.svg`](checkout-recovery.svg) — Fixture or asset / Fixture hoặc tài nguyên.
- [`command-path.svg`](command-path.svg) — Fixture or asset / Fixture hoặc tài nguyên.
- [`evidence-gate.svg`](evidence-gate.svg) — Fixture or asset / Fixture hoặc tài nguyên.
- [`inspector.svg`](inspector.svg) — Fixture or asset / Fixture hoặc tài nguyên.
- [`workbook.mjs`](workbook.mjs) — Source or reference / Mã hoặc tài liệu.
- [`workbook.test.mjs`](workbook.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->
