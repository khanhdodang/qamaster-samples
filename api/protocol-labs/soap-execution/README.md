# Local SOAP/WSDL/XSD execution labs 928–930 / Thực thi SOAP/WSDL/XSD cục bộ

This supplement retains the original trusted XML replay labs in the parent folder. Here Zeep parses an actual local WSDL 1.1 document, resolves the imported Orders XSD, builds a client from each document/literal binding and calls a synthetic loopback HTTP endpoint. lxml validates request/response/fault detail elements against the imported XSD. The fixture is read-only and only knows order O-1, amount 19.40. No external endpoint, authentication, credentials, real order data, production XML security or full WSDL specification conformance is claimed. SOAP 1.2 rejection HTTP 400 is this fixture's policy, not a universal protocol rule.

Bài bổ sung giữ mẫu phát lại XML tin cậy gốc ở thư mục cha. Zeep phân tích tài liệu WSDL 1.1 cục bộ thật, giải quyết import Orders XSD, tạo client từ từng binding document/literal và gọi endpoint HTTP loopback giả lập. lxml kiểm element request/response/chi tiết fault theo XSD đã import. Fixture chỉ đọc, chỉ biết đơn O-1 tổng 19,40. Không gọi endpoint ngoài, không kiểm xác thực, thông tin xác thực, đơn hàng thật, bảo mật parser production hay tuân thủ đầy đủ chuẩn WSDL. SOAP 1.2 trả HTTP 400 khi từ chối là chính sách fixture, không phải quy tắc phổ quát.

## Setup / Chuẩn bị

Python 3.11+; use a virtual environment. From this directory run:

```sh
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m unittest -v test_soap_labs.py
```

On Windows use `.venv\Scripts\activate`. The first install uses the configured Python package index; subsequent runs use local files and an ephemeral 127.0.0.1 port, with proxy environment disabled; never point the tests at external service addresses. Run the individual command in the activated environment. Expected all seven tests pass. Do not use Python -O.

Python 3.11+; dùng môi trường ảo và chạy lệnh trên tại thư mục này. Windows dùng `.venv\Scripts\activate`. Chỉ lần cài đặt tải phụ thuộc từ index Python đã cấu hình; các lần chạy sau dùng tệp cục bộ và cổng 127.0.0.1 tạm, tắt proxy môi trường; không hướng test vào dịch vụ ngoài. Chạy lệnh riêng trong môi trường đã kích hoạt. Kỳ vọng cả bảy test đạt. Không dùng Python -O.

| Lecture / Bài | Command / Lệnh                                   | Expected / Kỳ vọng           |
| ------------- | ------------------------------------------------ | ---------------------------- |
| 928           | `python -m unittest -v -k 928 test_soap_labs.py` | 2 passing tests / 2 test đạt |
| 929           | `python -m unittest -v -k 929 test_soap_labs.py` | 2 passing tests / 2 test đạt |
| 930           | `python -m unittest -v -k 930 test_soap_labs.py` | 3 passing tests / 3 test đạt |

## 928 — SOAP 1.1 namespaces and schema / Namespace và schema SOAP 1.1

The actual SOAP 1.1 binding accepts a GetOrder request, validates XSD, and returns O-1 plus decimal 19.40. The client's response must not depend on XML prefix spellings. Exercise: rename env to soap while keeping the namespace URI; expected pass. Change the service namespace URI to urn:wrong; XSD rejects the body. Inspect expanded namespace names and schema diagnostics before changing an assertion.

Binding SOAP 1.1 thực chấp nhận GetOrder, kiểm XSD rồi trả O-1 cùng số thập phân 19,40. Response client không phụ thuộc cách đặt prefix XML. Bài tập: đổi env thành soap, giữ URI namespace; kỳ vọng đạt. Đổi URI dịch vụ sang urn:wrong; XSD từ chối body. Xem tên namespace mở rộng và chẩn đoán schema trước khi sửa assertion.

## 929 — SOAP 1.2 Sender fault and HTTP evidence / SOAP 1.2 Sender Fault và bằng chứng HTTP

O-9 does not exist. Actual request returns a Sender fault, Reason “Order not found”, XSD-valid detail ORDER_NOT_FOUND and HTTP 400 under this fixture policy. A valid O-1 call returns success and a mismatched SOAP 1.2 Content-Type produces HTTP 415 before lookup. Exercise: switch fault request to O-1 and expect the negative-test fault assertion to fail because the request succeeds. Restore O-9. Do not substitute any arbitrary 4xx for the exact fault evidence.

O-9 không tồn tại. Request thật trả Sender fault, Reason “Order not found”, detail đúng XSD ORDER_NOT_FOUND và HTTP 400 theo chính sách fixture. Gọi O-1 hợp lệ thành công; Content-Type không khớp SOAP 1.2 trả HTTP 415 trước tra cứu. Bài tập: đổi request lỗi thành O-1 và kỳ vọng assertion fault của test âm thất bại vì request thành công. Khôi phục O-9. Không coi 4xx bất kỳ là bằng chứng fault đúng.

## 930 — WSDL binding and imported XSD compatibility / Tương thích binding WSDL và XSD import

Actual WSDL loading resolves local orders.xsd, both SOAP bindings and request/response/fault declarations. GetOrder works through both ports; FetchOrder does not exist. The imported schema rejects wrong decimal, missing required order ID and unrecognized extra field. Invalid ID and a DTD request are rejected before business lookup. Exercise: in a scratch copy rename the response total field to amount in XSD only; the existing fixture/client contract should fail. Restore the old schema unless an explicit versioned consumer change is agreed. This is executable validation of this complete local fixture, not third-party WSDL conformance or production security assurance.

Nạp WSDL thực giải quyết orders.xsd cục bộ, cả hai binding SOAP và khai báo request/response/fault. GetOrder chạy qua cả hai cổng; FetchOrder không tồn tại. Schema import từ chối số thập phân sai, thiếu ID bắt buộc và trường thừa không được định nghĩa. ID sai và request DTD bị từ chối trước tra cứu nghiệp vụ. Bài tập: trong bản sao đổi trường total thành amount chỉ trong XSD; hợp đồng fixture/client cũ phải thất bại. Khôi phục schema cũ nếu chưa thống nhất thay đổi consumer có phiên bản rõ. Đây là xác minh chạy thực fixture đầy đủ tại máy, không chứng minh tính tuân thủ WSDL của bên thứ ba hay bảo mật production.

## Troubleshooting / Khắc phục

- ImportError: activate the venv and install the pinned requirements.
- XMLSchema or Zeep error: check local orders.xsd location, QName namespace URI, required fields, decimal type and binding/operation before editing the client.
- Connection refused: the test starts its own loopback fixture. Check local loopback permission; never substitute an external SOAP endpoint.
- ImportError: kích hoạt venv và cài requirements đã ghim.
- Lỗi XMLSchema hoặc Zeep: xem vị trí orders.xsd cục bộ, URI QName, trường bắt buộc, kiểu thập phân và binding/operation trước sửa client.
- Connection refused: test tự khởi động fixture loopback. Kiểm quyền loopback cục bộ; không thay thành endpoint SOAP bên ngoài.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`orders.wsdl`](orders.wsdl) — Fixture or asset / Fixture hoặc tài nguyên.
- [`orders.xsd`](orders.xsd) — Fixture or asset / Fixture hoặc tài nguyên.
- [`requirements.txt`](requirements.txt) — Configuration / Cấu hình.
- [`test_soap_labs.py`](test_soap_labs.py) — Test / Kiểm thử.
<!-- sample-project-files:end -->
