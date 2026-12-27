import xml.etree.ElementTree as ET

xml = '<s:Envelope xmlns:s="http://schemas.xmlsoap.org/soap/envelope/" xmlns:b="urn:bookstore"><s:Body><b:GetOrderResponse><b:OrderId>O1</b:OrderId><b:Status>PAID</b:Status></b:GetOrderResponse></s:Body></s:Envelope>'
ns = {"s": "http://schemas.xmlsoap.org/soap/envelope/", "b": "urn:bookstore"}
root = ET.fromstring(xml)
assert root.tag == f'{{{ns["s"]}}}Envelope'
body = root.find("s:Body", ns)
assert body is not None
assert body.findtext("b:GetOrderResponse/b:OrderId", namespaces=ns) == "O1"
assert body.findtext("b:GetOrderResponse/b:Status", namespaces=ns) == "PAID"
assert body.find("s:Fault", ns) is None
print("PASS 928")
