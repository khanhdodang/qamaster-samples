# Test data volume estimation

Node.js 22+. Synthetic data; execution unverified.

1. Read model.mjs and identify inputs and units.
2. Run `node --test model.test.mjs` from this directory.
3. Expected: one passing test. Change inputs and compare with the worked solution.

Assumes constant integer records/s, one record per event; excludes indexes, replication and overhead. / Giả định tốc độ cố định, một bản ghi mỗi sự kiện; chưa tính index và overhead.

## Worked exercise / Bài tập có lời giải
10 records/s × 60 s × 200 bytes = 600 records, 120000 bytes. / 600 bản ghi, 120000 byte.

## Troubleshooting / Khắc phục
Check Node version, working directory and input units. / Kiểm tra phiên bản Node, thư mục và đơn vị đầu vào.
