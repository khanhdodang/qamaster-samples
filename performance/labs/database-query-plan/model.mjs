import { DatabaseSync } from 'node:sqlite';
import { pathToFileURL } from 'node:url';

export function comparePlans() {
  const db = new DatabaseSync(':memory:');
  try {
    db.exec(
      'CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER NOT NULL, status TEXT NOT NULL)',
    );
    const insert = db.prepare('INSERT INTO orders (customer_id, status) VALUES (?, ?)');
    db.exec('BEGIN');
    for (let i = 0; i < 5000; i++) insert.run(i % 100, i % 3 === 0 ? 'paid' : 'pending');
    db.exec('COMMIT');
    const query = 'SELECT id FROM orders WHERE customer_id = ? AND status = ? ORDER BY id';
    const plan = () =>
      db
        .prepare('EXPLAIN QUERY PLAN ' + query)
        .all(42, 'paid')
        .map((row) => row.detail);
    const before = plan();
    const rowsBefore = db
      .prepare(query)
      .all(42, 'paid')
      .map((row) => row.id);
    db.exec('CREATE INDEX orders_customer_status ON orders(customer_id, status)');
    const after = plan();
    const rowsAfter = db
      .prepare(query)
      .all(42, 'paid')
      .map((row) => row.id);
    return { before, after, rowsBefore, rowsAfter };
  } finally {
    db.close();
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { before, after, rowsBefore, rowsAfter } = comparePlans();
  console.log(
    JSON.stringify(
      { before, after, rowsBefore: rowsBefore.length, rowsAfter: rowsAfter.length },
      null,
      2,
    ),
  );
}
