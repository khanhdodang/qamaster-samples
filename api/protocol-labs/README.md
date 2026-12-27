# API protocol labs — GraphQL and SOAP / Bài thực hành giao thức API

Node.js 22+ (925–927) or Python 3.11+ (928–930); standard libraries only, no server or credentials. Run `node lab-925.mjs` etc.; for XML examples use `python3 lab-928.py` without -O. Expected PASS plus the ID and zero exit code; failed assertions are nonzero. No network calls. GraphQL samples replay recorded synthetic shapes, and SOAP/WSDL checks parse trusted local fixtures, not full schema/endpoint compliance.

Dùng Node.js 22+ hoặc Python 3.11+, chỉ thư viện chuẩn. Không dùng -O với Python vì tắt assertion. Kết quả PASS và ID, mã thoát 0; lỗi assertion mã khác 0. Không gọi mạng. Mẫu GraphQL phát lại cấu trúc giả lập; SOAP/WSDL phân tích fixture cục bộ tin cậy, không chứng minh tuân thủ schema hay endpoint đầy đủ.

## 925 — GraphQL operations and variables / Thao tác và biến GraphQL

A bookstore client requests only ID and title for one book. GraphQL selection sets express the requested fields; variables carry values separately from operation text. Verify the request operation name and variables, then exact expected response shape. This lab replays a contract fixture, not a GraphQL server.

Client cửa hàng sách yêu cầu ID và tên của một cuốn sách. Selection set GraphQL diễn tả trường được yêu cầu; biến truyền giá trị tách khỏi văn bản thao tác. Xác minh tên operation và biến, rồi cấu trúc response kỳ vọng. Bài thực hành phát lại fixture hợp đồng, không phải máy chủ GraphQL.

Exercise/solution: Change the expected selection to include author. The recorded response no longer proves the new contract; update both request and fixture only if the schema supports author.

Bài tập/lời giải: Đổi selection kỳ vọng có author. Response ghi lại không còn chứng minh hợp đồng mới; chỉ cập nhật yêu cầu và fixture khi schema hỗ trợ author.

## 926 — GraphQL errors and partial data / Lỗi và dữ liệu một phần GraphQL

A book is returned but a nullable recommendations field fails. GraphQL responses can contain data and errors together. HTTP success alone cannot establish operation success; assert errors, paths and expected field nullability. Request validation errors may have no data; response behavior follows the actual server contract.

Sách được trả về nhưng trường đề xuất nullable thất bại. Response GraphQL có thể chứa data và errors cùng lúc. HTTP thành công không đủ chứng minh operation thành công; kiểm tra errors, path và nullable kỳ vọng. Lỗi xác thực request có thể không có data; hành vi theo hợp đồng server thực.

Exercise/solution: Add a second error at a required book field. Reject it from the partial-data acceptance condition even though HTTP status is unchanged.

Bài tập/lời giải: Thêm lỗi thứ hai tại trường sách bắt buộc. Từ chối khỏi điều kiện chấp nhận dữ liệu một phần dù HTTP status không đổi.

## 927 — GraphQL cursor pagination and contract checks / Phân trang cursor và kiểm tra hợp đồng GraphQL

A client loads two pages of the bookstore connection. For a schema exposing the connection convention, use the previous endCursor for the next request, verify stable ordering and unique item identity within the modeled snapshot, and stop when hasNextPage is false. Cursors are opaque; do not assume integer offsets.

Client tải hai trang của connection cửa hàng sách. Với schema dùng quy ước connection, dùng endCursor trước cho request kế tiếp, kiểm tra thứ tự ổn định và ID duy nhất trong snapshot mô hình, dừng khi hasNextPage false. Cursor là giá trị opaque; không giả định offset số.

Exercise/solution: Repeat book B2 on the second page: the uniqueness assertion detects the overlap.

Bài tập/lời giải: Lặp sách B2 trên trang hai: assertion duy nhất phát hiện trùng.

## 928 — SOAP envelopes and namespace-aware assertions / SOAP envelope và assertion theo namespace

A SOAP 1.1 bookstore response contains an order lookup result. SOAP Envelope and Body are identified by namespace URI and local name, not the chosen XML prefix. Validate the expected operation, fields and namespace. Use only trusted local XML in this sample; production XML parsing must be hardened and reviewed.

Response SOAP 1.1 của cửa hàng sách chứa kết quả tra cứu đơn. SOAP Envelope và Body được xác định bởi URI namespace và tên cục bộ, không phải prefix XML. Xác thực operation, trường và namespace kỳ vọng. Chỉ dùng XML cục bộ tin cậy trong mẫu; parser XML sản xuất cần được bảo vệ và review.

Exercise/solution: Change prefix s to soap while keeping its namespace URI: assertions still pass. Change the service namespace URI and the operation lookup fails.

Bài tập/lời giải: Đổi prefix s thành soap giữ URI namespace: assertion vẫn đạt. Đổi URI namespace dịch vụ và tra cứu operation thất bại.

## 929 — SOAP faults and transport response evidence / SOAP Fault và bằng chứng response transport

A SOAP 1.2 checkout operation returns a Sender fault for a rejected synthetic request. Distinguish transport status from SOAP Fault structure and business side effects. SOAP 1.2 Fault has Code and Reason in the SOAP namespace; assert the specific expected rejection rather than treating any HTTP error as success. This fixture uses an application-defined transport expectation.

Thao tác SOAP 1.2 checkout trả Sender fault khi yêu cầu giả lập bị từ chối. Phân biệt trạng thái transport với cấu trúc SOAP Fault và tác dụng phụ nghiệp vụ. SOAP 1.2 Fault có Code và Reason trong namespace SOAP; kiểm tra từ chối cụ thể thay vì coi mọi lỗi HTTP là đạt. Fixture dùng kỳ vọng transport do ứng dụng định nghĩa.

Exercise/solution: Change the Reason text to empty: the evidence is incomplete. A successful response with no Fault must not pass the negative test.

Bài tập/lời giải: Đổi Reason thành rỗng: bằng chứng chưa đủ. Response thành công không Fault không được đạt kiểm thử âm.

## 930 — SOAP WSDL operation compatibility and capstone / Tương thích operation SOAP WSDL và dự án tổng kết

A consumer relies on the GetOrder operation and request/response message names in a fictional WSDL 1.1 interface fragment. Compare operation and message references against the agreed consumer contract. WSDL and XSD imports, full type constraints, bindings, endpoints and integration faults require separate validation. The small trusted fragment tests names only, not full WSDL compliance.

Consumer phụ thuộc operation GetOrder và tên message yêu cầu/response trong fragment giao diện WSDL 1.1 giả lập. So sánh operation và tham chiếu message với hợp đồng consumer đã thống nhất. Import WSDL/XSD, ràng buộc kiểu, binding, endpoint và lỗi tích hợp cần validation riêng. Fragment tin cậy nhỏ chỉ kiểm tên, không chứng minh tuân thủ toàn bộ WSDL.

Exercise/solution: Change GetOrderResponse to a different message: the compatibility assertion fails. Retain the old contract or coordinate an explicit versioned breaking change.

Bài tập/lời giải: Đổi GetOrderResponse thành message khác: assertion tương thích thất bại. Giữ hợp đồng cũ hoặc phối hợp thay đổi phá vỡ có phiên bản rõ ràng.

### Expanded WSDL QName exercise / Bài QName WSDL mở rộng

![WSDL QName contract](wsdl-qname.svg)

English: Run `python lab-930.py` (PASS 930), then `python -m unittest -v test_lab_930.py` (nine tests). The consumer depends on the WSDL 1.1 Orders/GetOrder input and output message qualified names. A prefix is an alias, not part of the business identity; compare namespace URI and local name. The parser retains in-scope namespace declarations for each element so local prefix shadowing cannot pass a root-only check. Validate the target namespace, one portType/operation/input/output, and each required message declaration.

Beginner: rename tns to shop while retaining urn:bookstore. Solution: identical QName, PASS. Intermediate: change only namespace URI or output name. Solution: contract mismatch even if XML is well-formed. Advanced: shadow tns on the output element, remove or duplicate the response declaration, or use an unbound prefix. Solution: separate failures, no compatibility pass. Run the corresponding tests and inspect exact errors. This only checks a trusted local WSDL fragment; imported schemas, type changes, binding and transport, SOAP fault behavior and end-to-end compatibility require separate validation. It refuses DTD/entity declarations but is not a production XML security parser.

Tiếng Việt: Chạy `python lab-930.py` (PASS 930), rồi `python -m unittest -v test_lab_930.py` (chín test). Consumer phụ thuộc QName message input/output của Orders/GetOrder WSDL 1.1. Prefix là bí danh, không phải định danh nghiệp vụ; đối chiếu URI namespace và tên cục bộ. Parser giữ khai báo namespace trong phạm vi mỗi element để shadow prefix cục bộ không thể qua kiểm tra chỉ ở root. Kiểm tra target namespace, đúng một portType/operation/input/output và khai báo message yêu cầu.

Cơ bản: đổi tns thành shop nhưng giữ urn:bookstore. Lời giải: QName giống nhau, PASS. Trung cấp: chỉ đổi URI namespace hoặc tên output. Lời giải: sai hợp đồng dù XML well-formed. Nâng cao: shadow tns tại element output, xóa hoặc nhân đôi khai báo response hay dùng prefix chưa khai báo. Lời giải: lỗi riêng, không đạt tương thích. Chạy test tương ứng và xem lỗi chính xác. Chỉ kiểm fragment WSDL cục bộ tin cậy; import schema, đổi kiểu, binding/transport, SOAP fault và tương thích đầu cuối cần validation riêng. Từ chối khai báo DTD/entity nhưng không phải parser bảo mật XML sản xuất.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`lab-925.mjs`](lab-925.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-926.mjs`](lab-926.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-927.mjs`](lab-927.mjs) — Source or reference / Mã hoặc tài liệu.
- [`lab-928.py`](lab-928.py) — Source or reference / Mã hoặc tài liệu.
- [`lab-929.py`](lab-929.py) — Source or reference / Mã hoặc tài liệu.
- [`lab-930.py`](lab-930.py) — Source or reference / Mã hoặc tài liệu.
- [`test_lab_930.py`](test_lab_930.py) — Test / Kiểm thử.
- [`wsdl-qname.svg`](wsdl-qname.svg) — Fixture or asset / Fixture hoặc tài nguyên.
- [`graphql-execution/`](graphql-execution/) — Project files / Tệp liên quan.
- [`soap-execution/`](soap-execution/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->
