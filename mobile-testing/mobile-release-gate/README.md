# Mobile release readiness gate / Điều kiện sẵn sàng phát hành di động

Canonical lesson 709. Original synthetic BookCart exercise (MIT). Requires Node.js 22+; no installation dependencies, device, cloud account or network required. This model is NOT an Android/iOS automation run. / Bài tập BookCart giả lập nguyên bản (MIT). Cần Node.js 22+; không cần cài phụ thuộc, thiết bị, tài khoản đám mây hay mạng. Mô hình KHÔNG phải lần chạy tự động hóa Android/iOS.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`model.mjs`](model.mjs) — Source or reference / Mã hoặc tài liệu.
- [`model.test.mjs`](model.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

**Objective and input:** Demo release requires all critical cases executed, no failed critical case, and at least one passed critical case on each required platform. Count pass/fail/blocked/not-run separately; no risk is silently waived.

1. Open this folder on a computer. Read `model.mjs` (the worked oracle) and the fixture inputs in `model.test.mjs`.
2. Predict the outcome for each named test, then run `node --test model.test.mjs`. Expected: 4 passing tests, 0 failures.
3. Compare your predictions with the worked solution: 4 planned: Android critical pass, iOS critical blocked, Android noncritical pass, iOS noncritical fail. Executed=3/4=75%; passes=2/3=66.7% of executed; no-go because iOS critical is blocked. Fail critical also blocks.
4. Exercise: Change iOS critical to pass, then verify the critical gate passes even with noncritical failure; report that remaining failure as an explicit risk, not a clean release. Add a new assertion or test, rerun, and record your reasoning.
5. Device follow-up (not executed here): Run only approved device/OS combinations with exact build metadata. Confirm counted cases and risk owner; real release decision remains with authorized stakeholders.

**Troubleshooting:** Confirm Node 22+, the current directory and exact file names; failed assertions are evidence to investigate, not a reason to weaken expected results. Label model output separately from device observations. Never use production accounts or private data.

## Tiếng Việt

**Mục tiêu và dữ liệu:** Bản phát hành demo yêu cầu tất cả ca critical đã chạy, không critical lỗi và có ít nhất một critical đạt trên mỗi nền tảng cần. Đếm đạt/lỗi/chặn/chưa chạy riêng; không âm thầm bỏ rủi ro.

1. Mở thư mục này trên máy tính. Đọc `model.mjs` (oracle kiểm thử có lời giải) và dữ liệu fixture trong `model.test.mjs`.
2. Dự đoán kết quả từng test, sau đó chạy `node --test model.test.mjs`. Mong đợi: 4 test đạt, 0 lỗi.
3. So với lời giải: 4 ca: Android critical đạt, iOS critical chặn, Android noncritical đạt, iOS noncritical lỗi. Đã chạy=3/4=75%; đạt=2/3=66,7% đã chạy; no-go vì iOS critical bị chặn. Critical lỗi cũng chặn.
4. Bài tập: Đổi iOS critical thành đạt, xác minh điều kiện critical đạt dù noncritical lỗi; báo lỗi còn lại là rủi ro rõ ràng, không phải bản phát hành sạch. Thêm assertion hoặc test mới, chạy lại và ghi lý do.
5. Xác minh thiết bị (chưa chạy tại đây): Chạy chỉ tổ hợp thiết bị/OS được duyệt có metadata build chính xác. Xác nhận số ca và người chịu rủi ro; quyết định phát hành thật thuộc người có thẩm quyền.

**Khắc phục:** Xác nhận Node 22+, thư mục hiện tại và tên tệp chính xác; assertion lỗi là bằng chứng cần điều tra, không phải lý do làm yếu kết quả mong đợi. Ghi riêng đầu ra mô hình và quan sát thiết bị. Không dùng tài khoản sản xuất hoặc dữ liệu riêng tư.
