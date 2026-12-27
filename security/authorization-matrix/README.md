# Authorization matrix regression / Hồi quy ma trận phân quyền

Bilingual synthetic practice for existing lesson 432. Node.js 22+, no network, credentials, external target or production security configuration.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`matrix.test.mjs`](matrix.test.mjs) — Test / Kiểm thử.
- [`policy.mjs`](policy.mjs) — Source or reference / Mã hoặc tài liệu.
<!-- sample-project-files:end -->

## English

Objective: turn role, action, tenant and ownership rules into expected decisions and assert absence of side effects on denial.
Illustrative policy: within one tenant, a viewer reads public records only. An editor also reads and updates assigned private records. Unknown roles and foreign tenants are denied. This is not a universal product policy.

1. Read policy.mjs and the eleven matrix rows in matrix.test.mjs.
2. Run `node --test matrix.test.mjs`. Expected: eleven passing cases.
3. Observe that every denied operation has no response body and leaves all records unchanged; an accepted update changes only the target record.
4. Exercise: add a row where an editor from tenant A attempts to read private-b. Worked solution: expected 403, no body and unchanged state, because the tenant does not match. Add the row and rerun.
5. Checkpoint: why does hiding an Update button not prove the update operation is denied? Solution: only testing the service boundary and resulting state establishes enforcement for this fixture.
   Troubleshooting: run in this directory with Node 22+. This in-memory service receives trusted fixture actors; production systems require authenticated identity and independently reviewed policies. No real service is tested.

## Tiếng Việt

Mục tiêu: chuyển quy tắc role, hành động, tenant và sở hữu thành quyết định mong đợi; assert không có tác động phụ khi bị từ chối.
Chính sách minh họa: trong cùng tenant, viewer chỉ đọc bản ghi công khai. Editor cũng đọc và cập nhật bản ghi riêng được giao. Role lạ và tenant khác bị từ chối. Đây không phải chính sách chung cho mọi sản phẩm.

1. Đọc policy.mjs và 11 hàng ma trận trong matrix.test.mjs.
2. Chạy `node --test matrix.test.mjs`. Mong đợi 11 case pass.
3. Quan sát thao tác bị từ chối không có body và mọi bản ghi giữ nguyên; cập nhật hợp lệ chỉ sửa bản ghi đích.
4. Bài tập: thêm hàng editor tenant A đọc private-b. Lời giải: 403, không body, trạng thái không đổi vì tenant khác. Thêm hàng rồi chạy lại.
5. Checkpoint: vì sao ẩn nút Update không chứng minh thao tác cập nhật bị cấm? Lời giải: phải kiểm tra ranh giới dịch vụ và trạng thái kết quả mới chứng minh thực thi trong fixture này.
   Khắc phục: chạy đúng thư mục với Node 22+. Dịch vụ in-memory nhận actor fixture tin cậy; production cần danh tính đã xác thực và chính sách được review độc lập. Không kiểm thử dịch vụ thật.
