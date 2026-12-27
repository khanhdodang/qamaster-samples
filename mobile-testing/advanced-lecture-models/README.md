# BookCart advanced offline teaching models / Mô hình thực hành ngoại tuyến nâng cao

Node.js 22+; no dependencies. No device, credentials, remote service or cloud execution.

```sh
node --test models.test.mjs
```

Read each fixture, predict the result, run the tests, then change one input and justify the observed outcome. If the command fails, confirm your working directory and Node version. Invalid values intentionally throw.

Đọc từng fixture, dự đoán kết quả, chạy test rồi đổi một đầu vào và giải thích kết quả. Nếu lệnh lỗi, kiểm tra thư mục làm việc và bản Node. Giá trị không hợp lệ cố ý ném lỗi.

| Lecture | Exercise / Bài tập                                                                        | Worked result / Lời giải                                               |
| ------- | ----------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 761     | Score impact × probability / Chấm tác động × xác suất                                     | 20 vs 2; prioritize checkout / ưu tiên thanh toán                      |
| 764     | Allocate 8 equal tasks to two devices / Chia 8 tác vụ đều cho hai máy                     | 240s ideal vs 480s serial; excludes setup / chưa tính thiết lập        |
| 766     | Add two hypothetical session retries / Thêm hai phiên retry giả định                      | 100 minutes, 20 fictional cost units / 100 phút, 20 đơn vị chi phí giả |
| 769     | Check candidate locator uniqueness / Kiểm tra locator duy nhất                            | zero missing, two ambiguous, one unique / 0 thiếu, 2 mơ hồ, 1 duy nhất |
| 782     | Evaluate failed checkout and skipped required iOS / Đánh giá lỗi thanh toán và iOS bỏ qua | hold; both reasons visible / hoãn, hiển thị cả hai lý do               |
| 783     | Compare median of cold and warm samples / So trung vị mẫu lạnh và ấm                      | 1300ms vs 500ms                                                        |
| 784     | Count frames exceeding 60Hz budget / Đếm frame vượt ngân sách 60Hz                        | 2/5 = 40%; not actual platform jank / không phải jank nền tảng thực    |

The SVG is an original conceptual illustration, not a screenshot or provider dashboard. All results are mathematical or simulated oracles; use pinned BookCart native framework for authorized runtime checks. Do not run paid cloud without approval. Device performance and compatibility remain unverified.

SVG là minh họa khái niệm gốc, không phải ảnh chụp hay dashboard nhà cung cấp. Kết quả là oracle toán học hoặc giả lập; dùng framework native BookCart đã ghim cho thực thi được phép. Không chạy cloud tính phí khi chưa duyệt. Hiệu năng và tương thích thiết bị chưa xác minh.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`models.mjs`](models.mjs) — Source or reference / Mã hoặc tài liệu.
- [`models.test.mjs`](models.test.mjs) — Test / Kiểm thử.
- [`release-gate.svg`](release-gate.svg) — Fixture or asset / Fixture hoặc tài nguyên.
<!-- sample-project-files:end -->
