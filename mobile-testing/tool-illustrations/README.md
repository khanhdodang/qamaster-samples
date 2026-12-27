# Mobile tool illustrations / Minh họa công cụ mobile

Original bilingual diagrams for QA Masterclass's BookCart lessons. These are conceptual illustrations, not screenshots, and do not reproduce a proprietary interface. Download or copy the SVG files to use offline. Each has an accessible title and description, contrasting labels and numbered annotations.

Sơ đồ song ngữ gốc cho các bài BookCart. Đây là minh họa khái niệm, không phải ảnh chụp màn hình hoặc bản sao giao diện độc quyền. Tải hoặc sao chép SVG để học offline. Mỗi hình có tiêu đề, mô tả truy cập, nhãn tương phản và đánh số.

| Illustration           |       Lecture | Checkpoint                                                                       |
| ---------------------- | ------------: | -------------------------------------------------------------------------------- |
| android-studio-avd.svg |           698 | Match the ADB serial to the selected emulator / Khớp serial ADB với máy ảo       |
| xcode-simulator.svg    |           699 | Distinguish simulator app from signed IPA / Phân biệt app simulator và IPA đã ký |
| inspector-contexts.svg |      721, 742 | Match selector to native or WebView context / Chọn locator đúng ngữ cảnh         |
| gesture-bounds.svg     |           733 | Verify target bounds and resulting cart state / Kiểm tra biên và trạng thái giỏ  |
| cloud-preflight.svg    |      773, 775 | Review authorization before any paid session / Duyệt quyền trước phiên tính phí  |
| ci-artifact-triage.svg | 778, 781, 782 | Correlate build SHA, results and artifacts / Đối chiếu SHA, kết quả và artifact  |

Use the pinned BookCart framework and capstone within this same repository; their README files contain exact versions, setup, test source and execution constraints. Native execution not verified here. / Dùng framework và đồ án BookCart đã ghim trong cùng kho; README có phiên bản, cách cài, mã test và giới hạn chạy. Chưa xác minh native tại đây.

Run the offline validation on a desktop with Node 22+: `node --test illustrations.test.mjs`. This validates SVG source accessibility/structure and that each figure is local; it does not run the tools or prove device behavior. / Chạy kiểm tra offline bằng Node 22+: `node --test illustrations.test.mjs`. Chỉ xác minh cấu trúc/truy cập SVG cục bộ, không chạy công cụ hay chứng minh hành vi thiết bị.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`android-studio-avd.svg`](android-studio-avd.svg) — Fixture or asset / Fixture hoặc tài nguyên.
- [`ci-artifact-triage.svg`](ci-artifact-triage.svg) — Fixture or asset / Fixture hoặc tài nguyên.
- [`cloud-preflight.svg`](cloud-preflight.svg) — Fixture or asset / Fixture hoặc tài nguyên.
- [`gesture-bounds.svg`](gesture-bounds.svg) — Fixture or asset / Fixture hoặc tài nguyên.
- [`illustrations.test.mjs`](illustrations.test.mjs) — Test / Kiểm thử.
- [`inspector-contexts.svg`](inspector-contexts.svg) — Fixture or asset / Fixture hoặc tài nguyên.
- [`xcode-simulator.svg`](xcode-simulator.svg) — Fixture or asset / Fixture hoặc tài nguyên.
<!-- sample-project-files:end -->
