"""Validate indexed source paths and generated README file maps without network."""

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
errors = []
indexed = 0
maps = 0

for index in [ROOT / "examples.json", *sorted(ROOT.glob("*/labs.json"))]:
    for row in json.loads(index.read_text(encoding="utf-8")):
        if not isinstance(row, dict) or "path" not in row:
            continue
        indexed += 1
        if not (ROOT / row["path"] / "README.md").is_file():
            errors.append(f"{index.name}: missing guide for {row['path']}")

for readme in sorted(ROOT.rglob("README.md")):
    if readme == ROOT / "README.md" or any(
        part in {".git", "node_modules", ".venv"} for part in readme.parts
    ):
        continue
    text = readme.read_text(encoding="utf-8")
    match = re.search(
        r"<!-- sample-project-files:start -->(.*?)<!-- sample-project-files:end -->",
        text,
        flags=re.S,
    )
    if not match:
        errors.append(f"{readme.relative_to(ROOT)}: missing project file map")
        continue
    maps += 1
    links = re.findall(r"\[\x60[^\x60]+\x60\]\(([^)]+)\)", match.group(1))
    if not links:
        errors.append(f"{readme.relative_to(ROOT)}: empty project file map")
    for link in links:
        if not (readme.parent / link).exists():
            errors.append(f"{readme.relative_to(ROOT)}: missing path {link}")

if errors:
    raise SystemExit("\n".join(errors))
print(f"PASS: {indexed} indexed entries; {maps} README file maps.")
