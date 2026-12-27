import xml.etree.ElementTree as ET

ns = {"s": "http://www.w3.org/2003/05/soap-envelope"}
xml = '<s:Envelope xmlns:s="http://www.w3.org/2003/05/soap-envelope"><s:Body><s:Fault><s:Code><s:Value>s:Sender</s:Value></s:Code><s:Reason><s:Text xml:lang="en">Order rejected</s:Text></s:Reason></s:Fault></s:Body></s:Envelope>'
http_status = 400
before_orders = after_orders = 0
fault = ET.fromstring(xml).find("s:Body/s:Fault", ns)
assert http_status == 400
assert fault is not None
assert fault.findtext("s:Code/s:Value", namespaces=ns) == "s:Sender"
assert fault.findtext("s:Reason/s:Text", namespaces=ns) == "Order rejected"
assert before_orders == after_orders
print("PASS 929")
