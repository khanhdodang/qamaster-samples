"""Trusted local WSDL 1.1 interface fragment, not full WSDL/XSD validation."""

import io
import re
import xml.etree.ElementTree as ET

W = "http://schemas.xmlsoap.org/wsdl/"
NS = "urn:bookstore"
WSDL = f"""<w:definitions xmlns:w="{W}" xmlns:tns="{NS}" targetNamespace="{NS}">
  <w:message name="GetOrderRequest"/><w:message name="GetOrderResponse"/>
  <w:portType name="Orders"><w:operation name="GetOrder">
    <w:input message="tns:GetOrderRequest"/><w:output message="tns:GetOrderResponse"/>
  </w:operation></w:portType>
</w:definitions>"""


def parse_scopes(text):
    # This exercise accepts only trusted small fixtures; no schema imports or network.
    if re.search(r"<!\s*(DOCTYPE|ENTITY)", text, re.I):
        raise ValueError("DTD/entity declaration not allowed")
    pending, stack, scopes = [], [], {}
    root = None
    for event, value in ET.iterparse(
        io.StringIO(text), events=("start-ns", "start", "end")
    ):
        if event == "start-ns":
            pending.append(value)
        elif event == "start":
            scope = dict(stack[-1]) if stack else {}
            scope.update(pending)
            pending.clear()
            scopes[value] = scope
            stack.append(scope)
            if root is None:
                root = value
        else:
            stack.pop()
    return root, scopes


def resolve_qname(value, scope):
    if not value or value.count(":") > 1:
        raise ValueError("invalid QName")
    prefix, separator, name = value.partition(":")
    if not separator:
        name, prefix = prefix, ""
    if not name or (separator and (not prefix or prefix not in scope)):
        raise ValueError("unbound QName")
    return scope.get(prefix, ""), name


def check_contract(text):
    root, scopes = parse_scopes(text)
    errors = []
    if root.tag != f"{{{W}}}definitions" or root.get("targetNamespace") != NS:
        return ["definitions namespace or targetNamespace mismatch"]
    messages = [m.get("name") for m in root.findall(f"{{{W}}}message")]
    ports = root.findall(f"{{{W}}}portType[@name='Orders']")
    if len(ports) != 1:
        return ["Orders portType missing or ambiguous"]
    ops = ports[0].findall(f"{{{W}}}operation[@name='GetOrder']")
    if len(ops) != 1:
        return ["GetOrder operation missing or ambiguous"]
    for tag, expected in [("input", "GetOrderRequest"), ("output", "GetOrderResponse")]:
        nodes = ops[0].findall(f"{{{W}}}{tag}")
        if len(nodes) != 1:
            errors.append(f"{tag} missing or ambiguous")
            continue
        node = nodes[0]
        try:
            actual = resolve_qname(node.get("message"), scopes[node])
        except ValueError:
            errors.append(f"{tag} message QName invalid")
            continue
        if actual != (NS, expected):
            errors.append(f"{tag} message contract mismatch")
        if messages.count(expected) != 1:
            errors.append(f"{expected} declaration missing or ambiguous")
    return errors


if __name__ == "__main__":
    errors = check_contract(WSDL)
    if errors:
        raise SystemExit("; ".join(errors))
    print("PASS 930")
