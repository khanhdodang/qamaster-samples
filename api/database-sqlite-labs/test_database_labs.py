"""Local synthetic SQL exercises. Run with Python 3.11+; no credentials."""

import concurrent.futures
import contextlib
import json
import random
import sqlite3
import tempfile
import threading
import time
import unittest
from decimal import Decimal
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.request import Request, build_opener, ProxyHandler


def connect(path=":memory:"):
    db = sqlite3.connect(path, timeout=3)
    db.execute("PRAGMA foreign_keys=ON")
    return db


def rows(db, query, args=()):
    return db.execute(query, args).fetchall()


class DatabaseLabs(unittest.TestCase):
    def test_296_integrity_keys_and_orphan_detection(self):
        with contextlib.closing(connect()) as db:
            # Import staging permits bad rows to expose both missing relationships.
            db.executescript(
                """
            CREATE TABLE orders(id TEXT PRIMARY KEY,total INTEGER);
            CREATE TABLE payments(order_id TEXT, amount INTEGER,status TEXT);
            INSERT INTO orders VALUES('O1',1200),('O2',800);
            INSERT INTO payments VALUES('O1',1200,'captured'),('O9',500,'captured');
            """
            )
            self.assertEqual(
                rows(
                    db,
                    "SELECT o.id FROM orders o LEFT JOIN payments p ON p.order_id=o.id WHERE p.order_id IS NULL",
                ),
                [("O2",)],
            )
            self.assertEqual(
                rows(
                    db,
                    "SELECT p.order_id FROM payments p LEFT JOIN orders o ON o.id=p.order_id WHERE o.id IS NULL",
                ),
                [("O9",)],
            )
            db.execute(
                "CREATE TABLE trusted_payments(order_id TEXT UNIQUE REFERENCES orders(id), amount INTEGER)"
            )
            db.execute("INSERT INTO trusted_payments VALUES('O1',1200)")
            with self.assertRaises(sqlite3.IntegrityError):
                db.execute("INSERT INTO trusted_payments VALUES('O9',500)")
            with self.assertRaises(sqlite3.IntegrityError):
                db.execute("INSERT INTO trusted_payments VALUES('O1',1200)")

    def test_297_owned_rows_explicit_selection(self):
        with contextlib.closing(connect()) as db:
            db.executescript(
                """CREATE TABLE orders(id TEXT,status TEXT,total INTEGER,test_run_id TEXT);
            INSERT INTO orders VALUES('O2','paid',2200,'run-A'),('O9','paid',500,'run-B'),('O1','pending',1200,'run-A');"""
            )
            self.assertEqual(
                rows(
                    db,
                    "SELECT id,status,total FROM orders WHERE test_run_id=? ORDER BY id",
                    ("run-A",),
                ),
                [("O1", "pending", 1200), ("O2", "paid", 2200)],
            )
            self.assertEqual(
                rows(
                    db,
                    "SELECT id,status,total FROM orders WHERE test_run_id=? ORDER BY id",
                    ("unknown",),
                ),
                [],
            )

    def test_298_join_cardinality(self):
        with contextlib.closing(connect()) as db:
            db.executescript(
                """CREATE TABLE orders(id TEXT PRIMARY KEY,status TEXT);
            CREATE TABLE payments(id TEXT PRIMARY KEY,order_id TEXT);
            INSERT INTO orders VALUES('O1','paid'),('O2','paid'),('O3','paid'),('O4','pending');
            INSERT INTO payments VALUES('P1','O1'),('P2','O2'),('P3','O2');"""
            )
            self.assertEqual(
                rows(
                    db,
                    "SELECT o.id,COUNT(p.id) FROM orders o LEFT JOIN payments p ON o.id=p.order_id WHERE o.status='paid' GROUP BY o.id HAVING COUNT(p.id) != 1 ORDER BY o.id",
                ),
                [("O2", 2), ("O3", 0)],
            )

    def test_299_aggregate_reconciliation(self):
        # SQLite does not provide a fixed-scale DECIMAL storage type. Use
        # exact integer minor units in SQL; Decimal in calculations.
        with contextlib.closing(connect()) as db:
            db.executescript(
                """CREATE TABLE orders(id TEXT, currency TEXT, subtotal INTEGER, discount INTEGER, tax INTEGER, capture INTEGER);
            INSERT INTO orders VALUES('O1','USD',1990,200,150,1940),('O2','USD',1000,100,90,989),('O3','USD',1000,0,0,998);"""
            )
            result = rows(
                db,
                "SELECT id,currency,subtotal-discount+tax AS expected,capture FROM orders ORDER BY id",
            )
            tolerance = Decimal("0.01")
            discrepancies = [
                (i, c) for i, c, e, a in result if abs(Decimal(e - a) / 100) > tolerance
            ]
            self.assertEqual(discrepancies, [("O3", "USD")])
            self.assertEqual(Decimal(result[0][2]) / 100, Decimal("19.40"))

    def test_300_transaction_rollback(self):
        with contextlib.closing(connect()) as db:
            db.executescript(
                """CREATE TABLE stock(id TEXT PRIMARY KEY,units INTEGER NOT NULL CHECK(units>=0));
            CREATE TABLE orders(id TEXT PRIMARY KEY); INSERT INTO stock VALUES('B1',1);"""
            )
            with self.assertRaises(RuntimeError):
                with db:
                    db.execute("UPDATE stock SET units=units-1 WHERE id='B1'")
                    self.assertEqual(rows(db, "SELECT units FROM stock"), [(0,)])
                    raise RuntimeError("synthetic fault before order insert")
            self.assertEqual(rows(db, "SELECT units FROM stock"), [(1,)])
            self.assertEqual(rows(db, "SELECT id FROM orders"), [])

    def test_301_concurrent_stock_reservation(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "inventory.sqlite"
            with contextlib.closing(connect(path)) as db:
                db.executescript(
                    """CREATE TABLE stock(id TEXT PRIMARY KEY,units INTEGER CHECK(units>=0));
                CREATE TABLE orders(id TEXT PRIMARY KEY); INSERT INTO stock VALUES('B1',1);"""
                )
            barrier = threading.Barrier(2, timeout=3)

            def reserve(order_id):
                with contextlib.closing(connect(path)) as db:
                    barrier.wait()
                    with db:
                        db.execute("BEGIN IMMEDIATE")
                        updated = db.execute(
                            "UPDATE stock SET units=units-1 WHERE id=? AND units>0",
                            ("B1",),
                        ).rowcount
                        if updated:
                            db.execute("INSERT INTO orders VALUES(?)", (order_id,))
                    return updated

            with concurrent.futures.ThreadPoolExecutor(max_workers=2) as pool:
                result = list(pool.map(reserve, ["O1", "O2"]))
            self.assertEqual(sorted(result), [0, 1])
            with contextlib.closing(connect(path)) as db:
                self.assertEqual(rows(db, "SELECT units FROM stock"), [(0,)])
                self.assertEqual(rows(db, "SELECT COUNT(*) FROM orders"), [(1,)])

    def test_302_migration_backfill_constraint(self):
        with contextlib.closing(connect()) as db:
            db.executescript(
                """CREATE TABLE orders(id TEXT PRIMARY KEY,status TEXT);
            INSERT INTO orders VALUES('O1',NULL),('O2','paid');"""
            )
            with db:
                db.execute("ALTER TABLE orders RENAME TO old_orders")
                db.execute(
                    "CREATE TABLE orders(id TEXT PRIMARY KEY,status TEXT NOT NULL CHECK(status IN ('pending','paid')))"
                )
                db.execute(
                    "INSERT INTO orders SELECT id,COALESCE(status,'pending') FROM old_orders"
                )
                db.execute("DROP TABLE old_orders")
            self.assertEqual(
                rows(db, "SELECT id,status FROM orders ORDER BY id"),
                [("O1", "pending"), ("O2", "paid")],
            )
            with self.assertRaises(sqlite3.IntegrityError):
                db.execute("INSERT INTO orders VALUES('O3',NULL)")
            with self.assertRaises(sqlite3.IntegrityError):
                db.execute("INSERT INTO orders VALUES('O3','unknown')")

    def test_303_api_create_readonly_verify_cleanup(self):
        # Loopback-only educational fixture, not a real application's API.
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "orders.sqlite"
            with contextlib.closing(connect(path)) as db:
                db.execute(
                    "CREATE TABLE orders(id TEXT PRIMARY KEY,status TEXT,total INTEGER)"
                )

            class Handler(BaseHTTPRequestHandler):
                def log_message(self, *args):
                    pass

                def reply(self, status, payload=None):
                    self.send_response(status)
                    if payload is not None:
                        self.send_header("Content-Type", "application/json")
                    self.end_headers()
                    if payload is not None:
                        self.wfile.write(json.dumps(payload).encode())

                def do_POST(self):
                    if self.path != "/fixtures/orders":
                        self.reply(404)
                        return
                    payload = json.loads(
                        self.rfile.read(int(self.headers["Content-Length"]))
                    )
                    with contextlib.closing(connect(path)) as db, db:
                        db.execute(
                            "INSERT INTO orders VALUES('O-test','pending',?)",
                            (payload["total"],),
                        )
                    self.reply(201, {"id": "O-test"})

                def do_DELETE(self):
                    if self.path != "/fixtures/orders/O-test":
                        self.reply(404)
                        return
                    with contextlib.closing(connect(path)) as db, db:
                        db.execute("DELETE FROM orders WHERE id=?", ("O-test",))
                    self.reply(204)

            with ThreadingHTTPServer(("127.0.0.1", 0), Handler) as server:
                thread = threading.Thread(target=server.serve_forever, daemon=True)
                thread.start()
                base = f"http://127.0.0.1:{server.server_port}/fixtures/orders"
                opener = build_opener(ProxyHandler({}))
                try:
                    with opener.open(
                        Request(
                            base,
                            data=b'{"total":1940}',
                            headers={"Content-Type": "application/json"},
                            method="POST",
                        ),
                        timeout=3,
                    ) as response:
                        self.assertEqual(response.status, 201)
                        order_id = json.load(response)["id"]
                    with contextlib.closing(
                        sqlite3.connect(path.as_uri() + "?mode=ro", uri=True)
                    ) as ro:
                        self.assertEqual(
                            rows(
                                ro,
                                "SELECT status,total FROM orders WHERE id=?",
                                (order_id,),
                            ),
                            [("pending", 1940)],
                        )
                        with self.assertRaises(sqlite3.OperationalError):
                            ro.execute("DELETE FROM orders")
                    with opener.open(
                        Request(base + "/" + order_id, method="DELETE"), timeout=3
                    ) as response:
                        self.assertEqual(response.status, 204)
                    with contextlib.closing(
                        sqlite3.connect(path.as_uri() + "?mode=ro", uri=True)
                    ) as ro:
                        self.assertEqual(rows(ro, "SELECT id FROM orders"), [])
                finally:
                    server.shutdown()
                    thread.join(timeout=3)

    def test_304_captured_by_order_currency(self):
        with contextlib.closing(connect()) as db:
            db.executescript(
                """CREATE TABLE orders(id TEXT, currency TEXT, total INTEGER, status TEXT);
            CREATE TABLE payments(order_id TEXT,currency TEXT,amount INTEGER,status TEXT);
            INSERT INTO orders VALUES('O1','USD',1200,'complete'),('O2','EUR',800,'complete'),('O3','USD',500,'pending');
            INSERT INTO payments VALUES('O1','USD',1200,'captured'),('O1','USD',1200,'reversed'),('O2','EUR',800,'pending'),('O2','USD',800,'captured'),('O3','USD',500,'pending');"""
            )
            result = rows(
                db,
                """SELECT o.id,o.currency,o.total,COALESCE(SUM(p.amount),0)
              FROM orders o LEFT JOIN payments p ON p.order_id=o.id AND p.currency=o.currency AND p.status='captured'
              WHERE o.status='complete' GROUP BY o.id,o.currency,o.total ORDER BY o.id""",
            )
            self.assertEqual(result, [("O1", "USD", 1200, 1200), ("O2", "EUR", 800, 0)])
            self.assertEqual(
                rows(
                    db,
                    "SELECT p.order_id,p.currency FROM payments p LEFT JOIN orders o ON o.id=p.order_id AND o.currency=p.currency WHERE o.id IS NULL AND p.status='captured'",
                ),
                [("O2", "USD")],
            )

    def test_305_etl_counts_normalization_rejection(self):
        records = [
            ("C1", " A@EXAMPLE.INVALID ", " "),
            ("C2", "b@example.invalid", "Blue"),
            ("C3", "bad-email", ""),
        ]
        with contextlib.closing(connect()) as db:
            db.executescript(
                "CREATE TABLE target(id TEXT,email TEXT,optional TEXT);CREATE TABLE rejected(id TEXT,reason TEXT);"
            )
            with db:
                for id, email, optional in records:
                    email = email.strip().lower()
                    optional = optional.strip() or None
                    if "@" not in email:
                        db.execute(
                            "INSERT INTO rejected VALUES(?,?)", (id, "invalid email")
                        )
                        continue
                    db.execute(
                        "INSERT INTO target VALUES(?,?,?)", (id, email, optional)
                    )
            self.assertEqual(
                rows(db, "SELECT * FROM target ORDER BY id"),
                [
                    ("C1", "a@example.invalid", None),
                    ("C2", "b@example.invalid", "Blue"),
                ],
            )
            self.assertEqual(
                rows(db, "SELECT * FROM rejected"), [("C3", "invalid email")]
            )
            self.assertEqual(
                sum(
                    rows(
                        db,
                        "SELECT COUNT(*) FROM target UNION ALL SELECT COUNT(*) FROM rejected",
                    )[i][0]
                    for i in range(2)
                ),
                len(records),
            )

    def test_306_synthetic_referential_shape(self):
        rng = random.Random(42)
        with contextlib.closing(connect()) as db:
            db.executescript(
                """CREATE TABLE customers(id INTEGER PRIMARY KEY);CREATE TABLE products(id INTEGER PRIMARY KEY,price INTEGER);
            CREATE TABLE orders(id INTEGER PRIMARY KEY,customer_id INTEGER REFERENCES customers(id),total INTEGER);
            CREATE TABLE items(order_id INTEGER REFERENCES orders(id),product_id INTEGER REFERENCES products(id),qty INTEGER);"""
            )
            db.executemany("INSERT INTO customers VALUES(?)", [(1,), (2,)])
            db.executemany("INSERT INTO products VALUES(?,?)", [(1, 100), (2, 250)])
            for id in range(1, 5):
                customer = rng.choice([1, 2])
                product = rng.choice([1, 2])
                qty = rng.randint(1, 3)
                price = {1: 100, 2: 250}[product]
                db.execute(
                    "INSERT INTO orders VALUES(?,?,?)", (id, customer, qty * price)
                )
                db.execute("INSERT INTO items VALUES(?,?,?)", (id, product, qty))
            self.assertEqual(rows(db, "PRAGMA foreign_key_check"), [])
            self.assertEqual(
                rows(
                    db,
                    """SELECT o.id FROM orders o JOIN items i ON o.id=i.order_id JOIN products p ON p.id=i.product_id
              GROUP BY o.id,o.total HAVING o.total<>SUM(i.qty*p.price)""",
                ),
                [],
            )
            self.assertEqual(rows(db, "SELECT COUNT(*) FROM items"), [(4,)])

    def test_307_masking_artifacts(self):
        markers = ["SYNTHETIC-ALPHA", "SYNTHETIC-BETA"]
        with tempfile.TemporaryDirectory() as tmp, contextlib.closing(connect()) as db:
            db.execute("CREATE TABLE customers(id INTEGER,email TEXT)")
            db.executemany(
                "INSERT INTO customers VALUES(?,?)",
                [(i, m + "@example.invalid") for i, m in enumerate(markers, 1)],
            )
            # Explicit fixture replacement, not a claim of irreversible anonymization.
            export = [
                {"id": id, "email": f"masked-{id}@example.invalid"}
                for id, _ in rows(db, "SELECT id,email FROM customers ORDER BY id")
            ]
            Path(tmp, "export.json").write_text(json.dumps(export), encoding="utf8")
            Path(tmp, "run.log").write_text(
                f"Exported {len(export)} rows", encoding="utf8"
            )
            for artifact in Path(tmp).iterdir():
                for marker in markers:
                    self.assertNotIn(marker, artifact.read_text(encoding="utf8"))
            self.assertEqual(len(export), 2)
            self.assertEqual(len({r["email"] for r in export}), 2)

    def test_308_worker_scoped_cleanup(self):
        with contextlib.closing(connect()) as db:
            db.executescript(
                """CREATE TABLE products(external_key TEXT PRIMARY KEY,name TEXT,run_id TEXT,worker TEXT);
            INSERT INTO products VALUES('A1','Book','R1','W1'),('A2','Book','R1','W2'),('A3','Book','R2','W1');"""
            )
            self.assertEqual(
                db.execute(
                    "DELETE FROM products WHERE run_id=? AND worker=?", ("R1", "W1")
                ).rowcount,
                1,
            )
            self.assertEqual(
                rows(db, "SELECT external_key FROM products ORDER BY external_key"),
                [("A2",), ("A3",)],
            )
            self.assertEqual(
                db.execute(
                    "DELETE FROM products WHERE run_id=? AND worker=?", ("R1", "W2")
                ).rowcount,
                1,
            )
            self.assertEqual(rows(db, "SELECT external_key FROM products"), [("A3",)])

    def test_309_safe_query_plans_and_timeout(self):
        with contextlib.closing(connect()) as db:
            db.executescript(
                "CREATE TABLE orders(id INTEGER PRIMARY KEY,test_run_id TEXT);CREATE INDEX ix_run ON orders(test_run_id);"
            )
            db.executemany(
                "INSERT INTO orders VALUES(?,?)", [(i, f"R{i%5}") for i in range(100)]
            )
            lookup = rows(
                db,
                "EXPLAIN QUERY PLAN SELECT id FROM orders WHERE test_run_id=?",
                ("R1",),
            )
            scan = rows(db, "EXPLAIN QUERY PLAN SELECT * FROM orders")
            self.assertTrue(
                any("SEARCH" in r[-1] and "ix_run" in r[-1] for r in lookup)
            )
            self.assertTrue(any("SCAN" in r[-1] for r in scan))
            self.assertEqual(
                len(
                    rows(
                        db,
                        "SELECT id FROM orders WHERE test_run_id=? ORDER BY id",
                        ("R1",),
                    )
                ),
                20,
            )
            # SQLite progress handler is a cooperative statement deadline; this
            # intentionally expired deadline tests interruption without load.
            deadline = time.monotonic() - 1
            db.set_progress_handler(lambda: int(time.monotonic() >= deadline), 1)
            try:
                with self.assertRaisesRegex(sqlite3.OperationalError, "interrupted"):
                    rows(db, "SELECT COUNT(*) FROM orders")
            finally:
                db.set_progress_handler(None, 0)
            self.assertEqual(rows(db, "SELECT COUNT(*) FROM orders"), [(100,)])

    def test_310_capstone_net_refunds_and_inventory(self):
        with contextlib.closing(connect()) as db:
            db.executescript(
                """CREATE TABLE orders(id TEXT,currency TEXT,subtotal INTEGER,discount INTEGER,tax INTEGER,status TEXT);
            CREATE TABLE ledger(order_id TEXT,currency TEXT,amount INTEGER,kind TEXT);
            CREATE TABLE inventory(order_id TEXT,units INTEGER);
            INSERT INTO orders VALUES('O1','USD',1000,100,90,'complete'),('O2','USD',800,0,0,'pending'),('O3','USD',500,0,0,'refunded');
            INSERT INTO ledger VALUES('O1','USD',990,'capture'),('O1','USD',990,'capture'),('O2','USD',800,'pending'),('O3','USD',500,'capture'),('O3','USD',500,'refund');
            INSERT INTO inventory VALUES('O1',-1),('O2',0),('O3',-1),('O3',1);"""
            )
            duplicate = rows(
                db,
                "SELECT order_id,COUNT(*) FROM ledger WHERE kind='capture' GROUP BY order_id HAVING COUNT(*)>1",
            )
            pending = rows(
                db, "SELECT order_id,amount FROM ledger WHERE kind='pending'"
            )
            refunded = rows(
                db, "SELECT order_id,amount FROM ledger WHERE kind='refund'"
            )
            net = rows(
                db,
                """SELECT o.id,o.subtotal-o.discount+o.tax,
              COALESCE(SUM(CASE WHEN l.kind='capture' THEN l.amount WHEN l.kind='refund' THEN -l.amount ELSE 0 END),0)
              FROM orders o LEFT JOIN ledger l ON l.order_id=o.id AND l.currency=o.currency
              GROUP BY o.id,o.subtotal,o.discount,o.tax ORDER BY o.id""",
            )
            self.assertEqual(duplicate, [("O1", 2)])
            self.assertEqual(pending, [("O2", 800)])
            self.assertEqual(refunded, [("O3", 500)])
            self.assertEqual(net, [("O1", 990, 1980), ("O2", 800, 0), ("O3", 500, 0)])
            self.assertEqual(
                rows(
                    db,
                    "SELECT order_id,SUM(units) FROM inventory GROUP BY order_id ORDER BY order_id",
                ),
                [("O1", -1), ("O2", 0), ("O3", 0)],
            )


if __name__ == "__main__":
    unittest.main()
