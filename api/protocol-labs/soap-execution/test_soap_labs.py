"""Trusted synthetic SOAP loopback fixture. No external endpoints or credentials."""

from contextlib import contextmanager
from decimal import Decimal
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import threading
import unittest
from lxml import etree
import requests
from zeep import Client, Settings, Transport
from zeep.exceptions import Fault

HERE = Path(__file__).resolve().parent
TNS = "urn:booknest:orders"
S11 = "http://schemas.xmlsoap.org/soap/envelope/"
S12 = "http://www.w3.org/2003/05/soap-envelope"
ACTION = "urn:booknest:GetOrder"


def tag(ns, name):
    return f"{{{ns}}}{name}"


def parse(xml):
    parser = etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)
    root = etree.fromstring(xml, parser)
    if root.getroottree().docinfo.doctype:
        raise ValueError("DTD forbidden")
    return root


def schema():
    return etree.XMLSchema(
        etree.parse(
            str(HERE / "orders.xsd"),
            etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False),
        )
    )


def envelope(ns):
    root = etree.Element(tag(ns, "Envelope"), nsmap={"env": ns, "b": TNS})
    return root, etree.SubElement(root, tag(ns, "Body"))


def success(ns):
    root, body = envelope(ns)
    response = etree.SubElement(body, tag(TNS, "GetOrderResponse"))
    etree.SubElement(response, tag(TNS, "orderId")).text = "O-1"
    etree.SubElement(response, tag(TNS, "total")).text = "19.40"
    schema().assertValid(response)
    return etree.tostring(root, xml_declaration=True, encoding="utf-8")


def reject(ns):
    root, body = envelope(ns)
    fault = etree.SubElement(body, tag(ns, "Fault"))
    if ns == S12:
        code = etree.SubElement(fault, tag(ns, "Code"))
        etree.SubElement(code, tag(ns, "Value")).text = "env:Sender"
        reason = etree.SubElement(fault, tag(ns, "Reason"))
        etree.SubElement(
            reason,
            tag(ns, "Text"),
            attrib={"{http://www.w3.org/XML/1998/namespace}lang": "en"},
        ).text = "Order not found"
        detail = etree.SubElement(fault, tag(ns, "Detail"))
    else:
        etree.SubElement(fault, "faultcode").text = "env:Client"
        etree.SubElement(fault, "faultstring").text = "Order not found"
        detail = etree.SubElement(fault, "detail")
    err = etree.SubElement(detail, tag(TNS, "ValidationFault"))
    etree.SubElement(err, tag(TNS, "code")).text = "ORDER_NOT_FOUND"
    schema().assertValid(err)
    return etree.tostring(root, xml_declaration=True, encoding="utf-8")


@contextmanager
def fixture():
    audit = []

    class Handler(BaseHTTPRequestHandler):
        def log_message(self, *args):
            pass

        def do_POST(self):
            ns = {"/soap11": S11, "/soap12": S12}.get(self.path)
            if ns is None:
                self.send_error(404)
                return
            ct = self.headers.get("Content-Type", "")
            if (ns == S11 and not ct.startswith("text/xml")) or (
                ns == S12 and not ct.startswith("application/soap+xml")
            ):
                self.send_error(415)
                return
            if (
                ns == S11 and self.headers.get("SOAPAction", "").strip('"') != ACTION
            ) or (ns == S12 and ACTION not in ct):
                self.send_error(400)
                return
            size = int(self.headers.get("Content-Length", "0"))
            if not 0 < size <= 16384:
                self.send_error(400)
                return
            try:
                root = parse(self.rfile.read(size))
                if root.tag != tag(ns, "Envelope"):
                    raise ValueError("wrong envelope")
                body = root.find(tag(ns, "Body"))
                if (
                    body is None
                    or len(body) != 1
                    or body[0].tag != tag(TNS, "GetOrderRequest")
                ):
                    raise ValueError("wrong body")
                schema().assertValid(body[0])
                requested = body[0].findtext(tag(TNS, "orderId"))
                audit.append((ns, requested))
                # Only O-1 exists; read-only synthetic lookup, no business side effects.
                result = success(ns) if requested == "O-1" else reject(ns)
                status = 200 if requested == "O-1" else (400 if ns == S12 else 500)
            except (ValueError, etree.XMLSyntaxError, etree.DocumentInvalid):
                self.send_error(400)
                return
            self.send_response(status)
            self.send_header(
                "Content-Type",
                (
                    "application/soap+xml; charset=utf-8"
                    if ns == S12
                    else "text/xml; charset=utf-8"
                ),
            )
            self.send_header("Content-Length", str(len(result)))
            self.end_headers()
            self.wfile.write(result)

    with ThreadingHTTPServer(("127.0.0.1", 0), Handler) as server:
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            yield f"http://127.0.0.1:{server.server_port}", audit
        finally:
            server.shutdown()
            thread.join(timeout=3)


def session():
    s = requests.Session()
    s.trust_env = False
    return s


def client(s):
    return Client(
        str(HERE / "orders.wsdl"),
        transport=Transport(session=s, timeout=3, operation_timeout=3),
        settings=Settings(
            strict=True, forbid_dtd=True, forbid_entities=True, forbid_external=True
        ),
    )


class SoapLabs(unittest.TestCase):
    def test_928_actual_soap11_binding_and_schema(self):
        with fixture() as (base, audit), session() as s:
            c = client(s)
            service = c.create_service(tag(TNS, "OrdersSoap11"), base + "/soap11")
            result = service.GetOrder(orderId="O-1")
            self.assertEqual(result.orderId, "O-1")
            self.assertEqual(result.total, Decimal("19.40"))
            self.assertEqual(audit, [(S11, "O-1")])

    def test_928_namespace_prefix_not_identity_and_schema_rejects_wrong_uri(self):
        good = success(S11)
        changed = good.replace(b"env:", b"soap:").replace(b"xmlns:env=", b"xmlns:soap=")
        root = parse(changed)
        self.assertEqual(root.tag, tag(S11, "Envelope"))
        body = root.find(tag(S11, "Body"))
        self.assertTrue(schema().validate(body[0]))
        wrong = changed.replace(TNS.encode(), b"urn:wrong")
        self.assertFalse(schema().validate(parse(wrong).find(tag(S11, "Body"))[0]))

    def test_929_actual_soap12_sender_fault_and_http_status(self):
        with fixture() as (base, audit), session() as s:
            c = client(s)
            service = c.create_service(tag(TNS, "OrdersSoap12"), base + "/soap12")
            with self.assertRaises(Fault) as caught:
                service.GetOrder(orderId="O-9")
            self.assertTrue(str(caught.exception.code).endswith("Sender"))
            self.assertEqual(caught.exception.message, "Order not found")
            self.assertTrue(schema().validate(caught.exception.detail[0]))
            self.assertEqual(
                caught.exception.detail[0].findtext(tag(TNS, "code")), "ORDER_NOT_FOUND"
            )
            request = c.create_message(service, "GetOrder", orderId="O-9")
            with s.post(
                base + "/soap12",
                data=etree.tostring(request),
                headers={
                    "Content-Type": 'application/soap+xml; charset=utf-8; action="urn:booknest:GetOrder"'
                },
                timeout=3,
                allow_redirects=False,
            ) as r:
                self.assertEqual(r.status_code, 400)
                self.assertIn("application/soap+xml", r.headers["Content-Type"])
                fault = parse(r.content).find(tag(S12, "Body")).find(tag(S12, "Fault"))
                self.assertEqual(
                    fault.findtext(tag(S12, "Reason") + "/" + tag(S12, "Text")),
                    "Order not found",
                )
            self.assertEqual(audit, [(S12, "O-9"), (S12, "O-9")])

    def test_929_success_is_not_fault_and_wrong_content_type_rejected(self):
        with fixture() as (base, audit), session() as s:
            c = client(s)
            service = c.create_service(tag(TNS, "OrdersSoap12"), base + "/soap12")
            self.assertEqual(service.GetOrder(orderId="O-1").total, Decimal("19.40"))
            request = etree.tostring(
                c.create_message(service, "GetOrder", orderId="O-9")
            )
            with s.post(
                base + "/soap12",
                data=request,
                headers={"Content-Type": "text/xml"},
                timeout=3,
                allow_redirects=False,
            ) as r:
                self.assertEqual(r.status_code, 415)
            self.assertEqual(audit, [(S12, "O-1")])

    def test_930_full_local_wsdl_resolves_import_bindings_and_operations(self):
        with fixture() as (base, _), session() as s:
            c = client(s)
            self.assertEqual(
                set(c.wsdl.services["BookNestOrders"].ports), {"Soap11", "Soap12"}
            )
            for binding, path in [
                ("OrdersSoap11", "soap11"),
                ("OrdersSoap12", "soap12"),
            ]:
                service = c.create_service(tag(TNS, binding), base + "/" + path)
                self.assertEqual(
                    service.GetOrder(orderId="O-1").total, Decimal("19.40")
                )
                with self.assertRaises(AttributeError):
                    getattr(service, "FetchOrder")
            for name in ["GetOrderRequest", "GetOrderResponse", "ValidationFault"]:
                self.assertIsNotNone(c.get_element(tag(TNS, name)))

    def test_930_imported_xsd_rejects_bad_type_missing_field_and_extra_field(self):
        response = parse(success(S11)).find(tag(S11, "Body"))[0]
        self.assertTrue(schema().validate(response))
        response.find(tag(TNS, "total")).text = "not-decimal"
        self.assertFalse(schema().validate(response))
        response.find(tag(TNS, "total")).text = "19.40"
        response.remove(response.find(tag(TNS, "orderId")))
        self.assertFalse(schema().validate(response))
        response.insert(0, etree.Element(tag(TNS, "orderId")))
        response[0].text = "O-1"
        self.assertTrue(schema().validate(response))
        etree.SubElement(response, tag(TNS, "extra"))
        self.assertFalse(schema().validate(response))

    def test_930_invalid_order_id_and_dtd_rejected_before_lookup(self):
        with fixture() as (base, audit), session() as s:
            c = client(s)
            service = c.create_service(tag(TNS, "OrdersSoap11"), base + "/soap11")
            request = c.create_message(service, "GetOrder", orderId="bad")
            payload = etree.tostring(request)
            headers = {"Content-Type": "text/xml", "SOAPAction": ACTION}
            with s.post(
                base + "/soap11",
                data=payload,
                headers=headers,
                timeout=3,
                allow_redirects=False,
            ) as r:
                self.assertEqual(r.status_code, 400)
            with s.post(
                base + "/soap11",
                data=b'<!DOCTYPE x [<!ENTITY e "test">]>' + payload,
                headers=headers,
                timeout=3,
                allow_redirects=False,
            ) as r:
                self.assertEqual(r.status_code, 400)
            self.assertEqual(audit, [])


if __name__ == "__main__":
    unittest.main()
