# Sample project standard / Chuẩn dự án mẫu

## Purpose / Mục đích

Keep each example runnable in its existing directory, with readable code and a learner-friendly README in English and Vietnamese. An example may model an isolated synthetic contract rather than exercise a real application.

Giữ mỗi ví dụ chạy được tại thư mục hiện tại, có mã dễ đọc và README song ngữ Anh–Việt. Ví dụ có thể chỉ mô hình hóa hợp đồng giả lập độc lập, không phải kiểm thử ứng dụng thật.

## Recommended structure / Cấu trúc khuyến nghị

```text
<existing-project>/
  README.md           # Learning guide / Hướng dẫn học
  <source files>      # Worked implementation / Mã có lời giải
  <test files>        # Expected contracts / Kiểm thử
  <fixtures>          # Synthetic, local inputs / Dữ liệu giả lập
  <runtime config>    # Only when the tool needs it / Cấu hình nếu cần
```

These are roles, not mandatory directory names. Do not move or rename existing files, lesson IDs, index paths, or immutable app pins. A single-file lab is valid. Keep lockfiles, fixtures, diagrams, licenses and verification records intact.

Đây là vai trò tệp, không bắt buộc tên thư mục. Không di chuyển hoặc đổi tên tệp, ID bài học, đường dẫn index hay pin SHA của app. Bài thực hành một tệp vẫn hợp lệ. Giữ lockfile, fixture, sơ đồ, giấy phép và hồ sơ xác minh.

## README template / Mẫu README

Use one clear H1. Include the following sections in each language or as paired bilingual sections.

1. **Overview and objective / Tổng quan và mục tiêu:** scenario, skill and scope limits.
2. **Prerequisites / Điều kiện:** exact runtime, required tools and dependencies.
3. **Project files / Tệp dự án:** actual paths to source, tests and fixtures.
4. **Run / Cách chạy:** copyable commands in order, from the correct directory.
5. **Expected results / Kết quả mong đợi:** what passes and what intentionally fails.
6. **Exercise and solution / Bài tập và lời giải:** change one input, predict, run, explain, restore.
7. **Troubleshooting / Khắc phục:** relevant failures and safe recovery.
8. **Verification / Xác minh:** date, runtime, observed results and limitations. Do not describe expected results as executed tests.

Do not claim native device, live AI, remote service, load capacity, or production verification from a synthetic fixture. Use authorized local targets only.

## Code formatting / Định dạng mã

- JavaScript/TypeScript: two spaces, single quotes, semicolons, 100-column guideline; Prettier 3.8.1.
- Python: four spaces, Black 25.11.0, 88-column guideline, Python 3.11 target.
- Java: four spaces, Prettier Java plugin 2.8.0; keep the existing JDK requirements.
- Swift/Gradle/shell/XML/HTML and lockfiles: follow their existing tool conventions; never change fixture bytes solely to satisfy visual formatting.
- No automatic updates to dependencies, expected values, selectors, fixtures, generated artifacts or sample pins.

Local formatting and validation do not require a manual CI run. See [AGENTS.md](../AGENTS.md) for the current CI quota policy.

## Local checks / Kiểm tra cục bộ

From the repository root:

```sh
python3 scripts/check_sample_structure.py
```

Run each sample's existing commands from its README. Formatting is not proof of runtime behavior; record dependency, platform and hardware limitations separately.

The exact canonical `ai-quality/capstone-workbench/qa-skill-contract.ts` is intentionally excluded from formatting: its original bytes are checked against the versioned skill-library manifest. Keep this and any future byte-pinned sources unchanged.

To format supported source files locally without touching fixtures or lockfiles:

```sh
npx --yes prettier@3.8.1 --write '**/*.{js,cjs,mjs,ts}'
python -m black .
```

Install Black 25.11.0 in a separate virtual environment when needed. For Java, use Prettier with the pinned Java plugin installed in a tooling environment; preserve import sets and executable tokens. Run each affected sample's tests after formatting.
