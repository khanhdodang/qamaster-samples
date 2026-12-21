import xml.etree.ElementTree as ET
wsdl='<w:definitions xmlns:w="http://schemas.xmlsoap.org/wsdl/" xmlns:tns="urn:bookstore" targetNamespace="urn:bookstore"><w:message name="GetOrderRequest"/><w:message name="GetOrderResponse"/><w:portType name="Orders"><w:operation name="GetOrder"><w:input message="tns:GetOrderRequest"/><w:output message="tns:GetOrderResponse"/></w:operation></w:portType></w:definitions>'
ns={'w':'http://schemas.xmlsoap.org/wsdl/'}
root=ET.fromstring(wsdl)
op=root.find("w:portType/w:operation[@name='GetOrder']",ns)
assert op is not None
assert op.find('w:input',ns).attrib['message']=='tns:GetOrderRequest'
assert op.find('w:output',ns).attrib['message']=='tns:GetOrderResponse'
assert {m.attrib['name'] for m in root.findall('w:message',ns)}=={'GetOrderRequest','GetOrderResponse'}
print("PASS 930")
