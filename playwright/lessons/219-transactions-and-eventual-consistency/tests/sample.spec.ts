import { test, expect } from '@playwright/test';
import { DatabaseSync } from 'node:sqlite';
test('rollback and bounded projection polling', async () => {
  const db = new DatabaseSync(':memory:');
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    db.exec(
      "CREATE TABLE orders(id TEXT PRIMARY KEY); BEGIN; INSERT INTO orders VALUES ('rollback'); ROLLBACK;",
    );
    expect(db.prepare('SELECT id FROM orders').all()).toEqual([]);
    db.exec("BEGIN; INSERT INTO orders VALUES ('committed'); COMMIT;");
    let projected: string[] = [];
    timer = setTimeout(() => {
      projected = db
        .prepare('SELECT id FROM orders')
        .all()
        .map((r) => String(r.id));
    }, 50);
    await expect.poll(() => projected, { timeout: 2000 }).toEqual(['committed']);
  } finally {
    if (timer) clearTimeout(timer);
    db.close();
  }
});
