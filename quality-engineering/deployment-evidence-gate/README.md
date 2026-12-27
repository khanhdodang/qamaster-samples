# Lesson 324 — Deployment verification and rollback evidence / Bằng chứng triển khai và rollback

![Deployment decision](decision.svg)

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`decision.svg`](decision.svg) — Fixture or asset / Fixture hoặc tài nguyên.
- [`gate.mjs`](gate.mjs) — Source or reference / Mã hoặc tài liệu.
- [`gate.test.mjs`](gate.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

Node 22+, no dependencies. Run `node --test gate.test.mjs`; expected eight passes. Fictional BookCart canary: compare stable and candidate revisions in the same five-minute window, minimum 100 requests each. Illustrative policy: maximum error rate 2%, maximum increase 1 percentage point, p95 ≤500ms, health and checkout smoke pass. Thresholds are team decisions, not universal reliability standards.

Baseline: 1/200=0.5%; candidate 2/200=1%; increase 0.5 percentage points, p95 300ms. Recommend promotion only when every required observation is valid and passes. Missing evidence means HOLD, not pass; a verified failure means ROLLBACK_RECOMMENDATION, never an automatic operational command. Evaluate independently valid metrics even when another observation is missing.

Beginner: set candidate requests=10/errors=0. Solution: HOLD; zero errors in a tiny sample is not sufficient.
Intermediate: baseline 0/200, candidate 3/200. Solution: 1.5% absolute ≤2%, but +1.5 points exceeds the allowed increase; rollback recommendation.
Advanced: set checkout failed with insufficient traffic. Solution: preserve both failure and evidence gap; critical smoke failure supports rollback recommendation. After authorized rollback, verify exact stable revision, health, checkout and reconciled data. Rollback success is not inferred from a completed command. If schema changes are irreversible, coordinate a roll-forward or mitigation with the service owner.

Use aligned workload and observation windows; this model does not calculate p95 from raw samples, measure statistical uncertainty or deploy anything. Confirm metrics provenance and the team's rollback authority. Do not connect to production from this lab.

## Tiếng Việt

Node 22+, không phụ thuộc. Chạy `node --test gate.test.mjs`; mong đợi tám test đạt. Canary BookCart giả lập: so bản stable và candidate cùng cửa sổ 5 phút, tối thiểu 100 request mỗi bản. Chính sách minh họa: tỷ lệ lỗi tối đa 2%, tăng tối đa 1 điểm phần trăm, p95 ≤500ms, smoke health và checkout đạt. Ngưỡng do nhóm quyết định, không phải chuẩn chung.

Baseline: 1/200=0,5%; candidate 2/200=1%; tăng 0,5 điểm phần trăm, p95 300ms. Chỉ đề xuất promote khi mọi quan sát yêu cầu hợp lệ và đạt. Thiếu bằng chứng là HOLD, không phải đạt; lỗi đã xác minh là ROLLBACK_RECOMMENDATION, không tự chạy thao tác. Đánh giá số liệu hợp lệ độc lập dù quan sát khác thiếu.

Cơ bản: đặt requests=10/errors=0 ở candidate. Lời giải: HOLD; không lỗi trong mẫu nhỏ chưa đủ.
Trung cấp: baseline 0/200, candidate 3/200. Lời giải: tuyệt đối 1,5% ≤2%, nhưng tăng 1,5 điểm vượt giới hạn; đề xuất rollback.
Nâng cao: checkout lỗi khi traffic thiếu. Lời giải: giữ cả lỗi lẫn khoảng trống bằng chứng; smoke critical lỗi hỗ trợ đề xuất rollback. Sau rollback được phép, xác minh đúng bản stable, health, checkout và đối soát dữ liệu. Không suy ra rollback thành công chỉ từ lệnh xong. Nếu schema không đảo được, phối hợp roll-forward hoặc giảm thiểu với owner.

Dùng workload và cửa sổ quan sát tương đương; mô hình không tính p95 từ mẫu thô, đo bất định thống kê hay triển khai gì. Xác nhận nguồn số liệu và thẩm quyền rollback của nhóm. Không kết nối production từ lab này.
