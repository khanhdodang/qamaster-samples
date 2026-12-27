# Lesson 779 — iOS simulator CI preflight / Kiểm tra trước CI simulator iOS

![Simulator selection and cleanup](preflight.svg)

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`preflight.mjs`](preflight.mjs) — Source or reference / Mã hoặc tài liệu.
- [`preflight.svg`](preflight.svg) — Fixture or asset / Fixture hoặc tài nguyên.
- [`preflight.test.mjs`](preflight.test.mjs) — Test / Kiểm thử.
<!-- sample-project-files:end -->

## English

Objective: distinguish a simulator lane from physical-device signing; verify host, approved Xcode, exact runtime/UUID, artifact target and bundle ID before running. Node 22+; run `node --test preflight.test.mjs` offline. Expected seven passes; no simulator, Appium, CI minutes or cloud is used.

The synthetic inventory has two simulator UUIDs, one shutdown authorized target and one already booted unrelated device. The pure planner returns argument arrays rather than executing shell commands. The selected target is supplied by the lab operator, not inferred from the name or first booted device. If it was originally shutdown, the plan includes boot, bootstatus, install and launch, and a cleanup command for that UUID only. A prebooted target produces no shutdown command; confirm its ownership and app-data policy separately.

Beginner exercise: set host to linux. Solution: ready=false, macOS required, no commands; do not report iOS executed.
Intermediate: change runtime, use an unknown UUID or supply iphoneos instead of iphonesimulator. Solution: reject before boot or install. Review the fourth through sixth tests.
Advanced: if target is already Booted and another simulator is also running, predict cleanup. Solution: no shutdown for the prebooted target; never use shutdown all or the booted alias. Under a dedicated CI simulator lane, register cleanup before boot, track whether the job owns the boot, and release only that UUID. Serialize access to the chosen simulator; this pure planner cannot enforce host ownership or locks.

On an authorized macOS host, gather actual evidence with `xcodebuild -version`, `xcode-select -p`, `xcrun simctl list devices --json`. Obtain exact runtime ID from the JSON, select a UUID approved by the device owner, inspect the simulator build target and Info.plist bundle ID; use the native BookCart framework's pinned setup. Do not use a signed physical-device artifact for this simulator lane. The sample inventory and expected Xcode string are teaching fixtures, not a claim about versions installed on this machine. The planner does not inspect the actual artifact binary or sign it.

Assessment: two devices are booted, launch uses "booted", and the job calls shutdown all. Is this isolated? No: the alias does not uniquely select the intended device and cleanup can affect another job. Exact UUID, explicit ownership and scoped cleanup are necessary; changing the retry count or report format is irrelevant.

## Tiếng Việt

Mục tiêu: phân biệt làn simulator với ký thiết bị thật; xác minh host, Xcode đã duyệt, runtime/UUID chính xác, đích artifact và ID bundle trước khi chạy. Node 22+; chạy `node --test preflight.test.mjs` ngoại tuyến. Mong đợi bảy test đạt; không dùng simulator, Appium, phút CI hay cloud.

Inventory giả lập có hai UUID simulator, một đích được phép đang Shutdown và một thiết bị không liên quan đang Booted. Planner thuần trả mảng đối số thay vì thực thi shell. Đích do người vận hành chỉ định, không suy từ tên hay thiết bị boot đầu tiên. Nếu ban đầu Shutdown, plan có boot, bootstatus, install, launch và lệnh dọn đúng UUID đó. Đích đã Booted không sinh lệnh shutdown; xác nhận riêng quyền sở hữu và chính sách dữ liệu app.

Cơ bản: đổi host thành linux. Lời giải: ready=false, yêu cầu macOS, không lệnh; không báo iOS đã chạy.
Trung cấp: đổi runtime, dùng UUID không biết hoặc iphoneos thay iphonesimulator. Lời giải: từ chối trước boot/install. Xem test thứ tư đến sáu.
Nâng cao: đích đã Booted và simulator khác cũng chạy, dự đoán cleanup. Lời giải: không shutdown đích đã boot; không dùng shutdown all hay alias booted. Với làn CI simulator riêng, đăng ký cleanup trước boot, theo dõi job có sở hữu lần boot không và chỉ giải phóng UUID đó. Truy cập simulator đã chọn phải tuần tự; planner thuần không thực thi quyền sở hữu hay khóa trên host.

Trên macOS được phép, thu bằng chứng thật bằng `xcodebuild -version`, `xcode-select -p`, `xcrun simctl list devices --json`. Lấy ID runtime chính xác từ JSON, chọn UUID do chủ thiết bị duyệt, kiểm tra đích build simulator và bundle ID trong Info.plist; dùng setup framework native BookCart đã ghim. Không dùng artifact ký thiết bị thật cho làn simulator. Inventory và chuỗi Xcode mong đợi là fixture học tập, không khẳng định phiên bản cài trên máy này. Planner không kiểm tra binary artifact thật hay ký nó.

Đánh giá: hai thiết bị đã boot, launch dùng "booted" và job gọi shutdown all. Đã cô lập chưa? Chưa: alias không chọn duy nhất đích mong muốn và cleanup ảnh hưởng job khác. Cần UUID chính xác, quyền sở hữu và dọn có phạm vi; đổi số retry hoặc định dạng báo cáo không giải quyết vấn đề.
