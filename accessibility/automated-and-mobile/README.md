# Automated and mobile accessibility / Tự động hóa và tiếp cận di động

Model labs: Node.js 20+; no dependencies needed. Run individually, e.g. `node lab-1014.mjs` (replace ID through 1023). Expected PASS. These are decision models, not real AT or conformance tests.

Bài mô hình: Node.js 20+; chạy từng tệp theo ID 1014–1023. Không cần phụ thuộc; mong đợi PASS. Không chứng minh AT thật hay đạt chuẩn.

## Real local browser companion / Bài trình duyệt cục bộ thật

1. Run `npm ci`, then `npx playwright install chromium` on an authorized local computer.
2. Run `npm test`. Alternatively set CHROMIUM_PATH to an installed compatible Chromium executable (not a wrapper with missing binary).
3. Expected: initial closed dialog has zero scoped button-name violations; open dialog detects the deliberately unlabeled button; corrected label clears that scoped violation; role locator removes only Book A and status text updates.
4. Manual tests: open the same local HTML using the supported browser, verify Tab/focus, announcement, and entire task. These are separate from the automated check.

1. Chạy `npm ci`, rồi `npx playwright install chromium` trên máy cục bộ được phép.
2. Chạy `npm test`. Có thể đặt CHROMIUM_PATH trỏ đến Chromium tương thích đã cài.
3. Mong đợi: khi đóng dialog không có lỗi button-name trong phạm vi; mở dialog phát hiện nút cố ý thiếu nhãn; sửa nhãn hết lỗi trong phạm vi; locator theo role chỉ xóa sách A và trạng thái cập nhật.
4. Thủ công: mở HTML cục bộ bằng trình duyệt hỗ trợ, kiểm Tab/focus, lời đọc và toàn tác vụ. Tách khỏi test tự động.

Execution observed: Node 24, Playwright 1.66.1, axe-core 4.14.1, Chromium 158 headless local binary, passed. Official Playwright-managed browser download was unavailable in the cloud; used a locally unpacked compatible Chromium for the confirmed run. Only button-name rule and the listed functional assertions ran. Not a complete axe scan, WCAG claim, speech/AT test or mobile device acceptance.
