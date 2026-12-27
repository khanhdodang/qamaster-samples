# GraphQL schema execution labs 925–927 / Thực thi schema GraphQL

These exercises complement the standard-library replay labs in the parent directory. The installed GraphQL.js execution engine parses and validates real operations, coerces variables, calls resolvers, and applies GraphQL nullability and error semantics against a three-book **synthetic, immutable local snapshot**. They do not start an HTTP endpoint, validate authentication, measure production performance, or contact an external service. Do not infer HTTP status from the execution result.

Các bài này bổ sung mẫu phát lại dùng thư viện chuẩn ở thư mục cha. Engine GraphQL.js thực sự phân tích, xác thực operation, chuẩn hóa biến, gọi resolver và áp dụng ngữ nghĩa nullable/lỗi của GraphQL trên snapshot ba cuốn sách giả lập, cố định, cục bộ. Không mở endpoint HTTP, không kiểm chứng xác thực hay hiệu năng sản xuất, không gọi dịch vụ ngoài. Không suy diễn HTTP status từ kết quả thực thi.

## Setup / Chuẩn bị

Node.js 22+ and npm; from this directory run `npm ci --ignore-scripts --no-audit --no-fund` once. This downloads only the locked GraphQL.js package from the configured npm registry; execution thereafter uses no network. Run `npm test` for all nine tests. Each individual command below runs only that lesson's selected tests; skips are the other lesson IDs.

Node.js 22+ và npm; tại thư mục này chạy `npm ci --ignore-scripts --no-audit --no-fund` một lần. Chỉ tải package GraphQL.js được ghim từ registry npm đã cấu hình; chạy test sau đó không cần mạng. Chạy `npm test` cho cả chín test. Lệnh riêng từng bài ở dưới chỉ chạy nhóm có ID tương ứng; các bài còn lại được bỏ qua.

| Lesson / Bài | Run / Chạy        | Expected / Kỳ vọng                |
| ------------ | ----------------- | --------------------------------- |
| 925          | `npm run lab:925` | Four passing tests / Bốn test đạt |
| 926          | `npm run lab:926` | Two passing tests / Hai test đạt  |
| 927          | `npm run lab:927` | Three passing tests / Ba test đạt |

## 925 — Variables and selection / Biến và trường được chọn

Input: operation Book, ID B1, fields id and title. Output must contain only those fields. Extend the actual selection with author and assert the returned A. Reader; a missing required ID or unknown field must fail validation before data is returned. An unknown book ID is valid input with a nullable result. In a scratch copy, change the expected title to a wrong value to observe a failed assertion; restore the expected title, not the application data.

Đầu vào: operation Book, ID B1, hai trường id và title. Kết quả chỉ chứa hai trường này. Thêm author vào selection thật và kiểm tra A. Reader; thiếu ID bắt buộc hoặc dùng trường lạ phải thất bại xác thực trước khi trả data. ID sách không tồn tại vẫn là đầu vào hợp lệ với kết quả nullable. Trong bản sao thử nghiệm, đổi title kỳ vọng thành giá trị sai để quan sát assertion thất bại; khôi phục kỳ vọng đúng, không sửa dữ liệu ứng dụng theo test sai.

## 926 — Partial data versus null propagation / Dữ liệu một phần và lan truyền null

The explicit synthetic fault selector in schema.mjs causes the recommendations resolver to throw. Compare success ([]), partial failure (other fields remain and recommendations is null; exact path and code) and a non-null title failure (the whole nullable book becomes null). Exercise: add an alias to recommendations in the query and update the path assertion to that response alias. The error path describes the response field name, not necessarily the schema name. A missing variable is a request validation error, with no data field and no resolver path.

Bộ chọn lỗi giả lập trong schema.mjs làm resolver recommendations ném lỗi. So sánh thành công ([]), lỗi một phần (trường còn lại vẫn có, recommendations null; kiểm tra path và code chính xác) và lỗi title không nullable (toàn bộ book nullable trở thành null). Bài tập: đặt alias cho recommendations và cập nhật assertion path thành alias trong response. Path mô tả tên trường response, không nhất thiết là tên trong schema. Thiếu biến là lỗi xác thực request, không có data hay path của resolver.

## 927 — Cursor pagination / Phân trang cursor

Query books(first: 2), use returned endCursor for the next request, assert IDs B1/B2 then B3, no duplicate IDs and hasNextPage false. Exercise: use `"0"` as after; this is not a recognized opaque cursor and returns INVALID_CURSOR rather than the first page. After opaque-c, a valid request returns an empty edge list with null endCursor and hasNextPage false. Size 0 or 3 is rejected under this fixture's explicit 1–2 rule; this rule is not a general GraphQL specification requirement. Snapshot ordering is a fixture guarantee, not a production concurrency claim.

Truy vấn books(first: 2), lấy endCursor trả về cho request kế, kiểm tra B1/B2 rồi B3, không trùng ID và hasNextPage false. Bài tập: dùng `"0"` cho after; cursor opaque này không được công nhận và trả INVALID_CURSOR thay vì quay về trang đầu. Sau opaque-c, request hợp lệ trả danh sách edge rỗng, endCursor null, hasNextPage false. Kích thước 0 hoặc 3 bị từ chối theo quy tắc 1–2 của fixture, không phải yêu cầu phổ quát của chuẩn GraphQL. Thứ tự snapshot do fixture bảo đảm, không phải bằng chứng về đồng thời trên production.

## Troubleshooting / Khắc phục

- MODULE_NOT_FOUND: run npm ci from this directory with the checked-in lockfile; do not replace the pinned version.
- An unexpected data field or error path: inspect the exact selected operation and variable object; distinguish validation from resolver execution. Never swallow errors to force green.
- Wrong page: inspect returned opaque cursor and hasNextPage, not a numeric offset; keep the fixed snapshot during the exercise.
- MODULE_NOT_FOUND: chạy npm ci ngay thư mục này với lockfile có sẵn; không tự đổi phiên bản đã ghim.
- Data hoặc error path khác kỳ vọng: xem operation và biến chính xác; phân biệt xác thực với thực thi resolver. Không bỏ qua lỗi để ép test đạt.
- Trang sai: xem cursor opaque và hasNextPage được trả, không dùng offset số; giữ snapshot cố định trong bài.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`graphql.test.mjs`](graphql.test.mjs) — Test / Kiểm thử.
- [`package.json`](package.json) — Configuration / Cấu hình.
- [`schema.mjs`](schema.mjs) — Source or reference / Mã hoặc tài liệu.
<!-- sample-project-files:end -->
