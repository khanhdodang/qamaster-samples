import { test, expect } from '@playwright/test';
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
test('read-only connection verifies seeded record', () => {
  const dir = mkdtempSync(join(tmpdir(), 'qa-db-'));
  const path = join(dir, 'demo.sqlite');
  try {
    const seed = new DatabaseSync(path);
    try {
      seed.exec('CREATE TABLE products(id TEXT PRIMARY KEY, price INTEGER)');
      seed.prepare('INSERT INTO products VALUES (?,?)').run('p1', 15);
    } finally {
      seed.close();
    }
    const reader = new DatabaseSync(path, { readOnly: true });
    try {
      expect(reader.prepare('SELECT price FROM products WHERE id=?').get('p1')).toEqual({
        price: 15,
      });
      expect(() => reader.prepare('DELETE FROM products').run()).toThrow();
    } finally {
      reader.close();
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
