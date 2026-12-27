# Accessibility control evidence / Bằng chứng truy cập nút điều khiển

Canonical lesson 714. Original synthetic BookCart exercise (MIT). Requires Node.js 22+; no installation dependencies, device, cloud account or network required. This model is NOT an Android/iOS automation run. / Bài tập BookCart giả lập nguyên bản (MIT). Cần Node.js 22+; không cần cài phụ thuộc, thiết bị, tài khoản đám mây hay mạng. Mô hình KHÔNG phải lần chạy tự động hóa Android/iOS.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** An illustrative QA acceptance contract requires a named operable control, width/height at least 48 dp, non-color state description for toggles, and an accessible focus indication. Evaluate supplied evidence, not real UI pixels.

1. Open this folder on a computer. Read `model.mjs` (the worked oracle) and the fixture inputs in `model.test.mjs`.
2. Predict the outcome for each named test, then run `node --test model.test.mjs`. Expected: 4 passing tests, 0 failures.
3. Compare your predictions with the worked solution: A named 48×48 button with focus indication passes this narrow contract. An unnamed 40×48 toggle without state text fails name, target-size and state; missing focus mark fails independently. Contrast and assistive technology still need separate checks.
4. Exercise: Set name and dimensions on the failing toggle; it still fails state until explicit state text is supplied. Do not infer full accessibility compliance. Add a new assertion or test, rerun, and record your reasoning.
5. Device follow-up (not executed here): On Android/iOS test build, enable TalkBack/VoiceOver, navigate to control, confirm announced name/role/state and focus after actions; measure targets and contrast with approved tools, including larger text.

**Troubleshooting:** Confirm Node 22+, the current directory and exact file names; failed assertions are evidence to investigate, not a reason to weaken expected results. Label model output separately from device observations. Never use production accounts or private data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Hợp đồng QA minh họa yêu cầu nút vận hành có tên, rộng/cao tối thiểu 48 dp, mô tả trạng thái không chỉ màu cho toggle và dấu hiệu tiêu điểm dễ tiếp cận. Đánh giá bằng chứng đã cung cấp, không phải pixel UI thật.

1. Mở thư mục này trên máy tính. Đọc `model.mjs` (oracle kiểm thử có lời giải) và dữ liệu fixture trong `model.test.mjs`.
2. Dự đoán kết quả từng test, sau đó chạy `node --test model.test.mjs`. Mong đợi: 4 test đạt, 0 lỗi.
3. So với lời giải: Nút có tên 48×48 kèm dấu tiêu điểm đạt hợp đồng hẹp này. Toggle không tên 40×48 thiếu text trạng thái lỗi name, target-size và state; thiếu dấu tiêu điểm lỗi riêng. Tương phản và công nghệ hỗ trợ cần kiểm tra riêng.
4. Bài tập: Thêm tên và kích thước cho toggle lỗi; vẫn lỗi state tới khi có text trạng thái rõ. Không suy ra tuân thủ khả năng tiếp cận đầy đủ. Thêm assertion hoặc test mới, chạy lại và ghi lý do.
5. Xác minh thiết bị (chưa chạy tại đây): Trên build test Android/iOS, bật TalkBack/VoiceOver, điều hướng đến nút, xác nhận tên/vai trò/trạng thái được đọc và tiêu điểm sau thao tác; đo vùng chạm và tương phản bằng công cụ được duyệt, gồm chữ lớn.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp chính xác; assertion lỗi là bằng chứng cần điều tra, không phải lý do làm yếu kết quả mong đợi. Ghi riêng đầu ra mô hình và quan sát thiết bị. Không dùng tài khoản sản xuất hoặc dữ liệu riêng tư.
