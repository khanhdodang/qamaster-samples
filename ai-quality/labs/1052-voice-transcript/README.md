# Lesson 1052 — Voice AI evaluation: transcript content, speakers and time boundaries

Đánh giá AI giọng nói: nội dung transcript, người nói và biên thời gian

## Project files / Tệp dự án

<!-- sample-project-files:start -->
- [`lab.test.mjs`](lab.test.mjs)
<!-- sample-project-files:end -->

## English

**Prerequisites:** Node.js 22+, standard library. Reviewed transcript and timecodes are synthetic text; no audio or ASR provider required.

**Run:** `node --test lab.test.mjs`

**Expected and verification:** Three offline checks passed: normalized text and bounded times with speakers; word substitution, speaker swap, overlap, omitted turn, drift 151ms fail, 150ms inclusive passes.

**Exercise and solution direction:** Compare end drift exactly 150 and 151 ms, then swap speakers with identical text; expect separate failures.

**Troubleshooting:** A normalization rule is not semantic grading and this fixture does not measure ASR or audio quality.

All examples use synthetic local fixtures and controlled inputs. No production system, credentials, paid model calls or live customer data.

## Tiếng Việt

**Điều kiện:** Node.js 22+, thư viện chuẩn. Transcript và timecode duyệt là text giả lập; không cần audio hay nhà cung cấp ASR.

**Chạy:** `node --test lab.test.mjs`

**Kết quả mong đợi và xác minh:** Ba test offline đạt: text chuẩn hóa, thời gian giới hạn và đúng speaker; đổi từ/người nói/chồng/thiếu lượt/lệch 151ms trượt, 150ms đạt.

**Bài tập và hướng giải:** So lệch cuối đúng 150 và 151 ms, rồi đổi speaker dù text giống; dự đoán lỗi riêng.

**Khắc phục:** Quy tắc chuẩn hóa không chấm ngữ nghĩa; fixture không đo ASR hay chất lượng audio.

Chỉ fixture giả lập cục bộ và dữ liệu kiểm soát; không dùng hệ thống thật, thông tin xác thực, model trả phí hay dữ liệu khách thật.
