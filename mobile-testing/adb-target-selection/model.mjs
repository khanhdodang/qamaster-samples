// MIT: illustrative, dependency-free BookCart test oracle; no device or network.
export function evaluate({ output, serial }) {
  if (!/^[a-zA-Z0-9._:-]+$/.test(serial)) return null;
  const rows = output
    .split(/\r?\n/)
    .map((l) => l.trim().split(/\s+/))
    .filter((r) => r[0] === serial);
  return rows.length === 1 && rows[0][1] === 'device'
    ? ['adb', '-s', serial, 'shell', 'dumpsys', 'package', 'com.example.bookcart']
    : null;
}
