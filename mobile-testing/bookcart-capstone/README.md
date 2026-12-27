# Mobile release capstone / Đồ án nghiệm thu mobile

**Goal / Mục tiêu:** deliver evidence-based release recommendation for synthetic BookCart on Android and iOS, including failure recovery, permissions, hybrid navigation, lifecycle, concurrent execution and artifacts. / Đưa ra khuyến nghị phát hành dựa trên bằng chứng cho BookCart giả lập Android/iOS, gồm phục hồi lỗi, quyền, hybrid, vòng đời, chạy đồng thời và báo cáo.

## 1. Prepare / Chuẩn bị

From this folder run `node run.mjs check` (installs locked dependencies, checks TypeScript and config contracts; does not connect to devices/cloud). Follow [framework setup](../appium-framework/README.md) to build Debug apps, install Appium drivers, select an authorized fresh emulator/simulator and launch server. Android API 33+, iOS 16.4+ for inspectable WebView. Install a ChromeDriver compatible with Android System WebView (configure Appium chromedriverExecutable capability if needed). Do not enable automatic insecure driver downloads. / Chạy lệnh kiểm tra không kết nối thiết bị/cloud. Theo hướng dẫn build Debug, cài Appium driver, chọn emulator/simulator mới được phép, mở server. Cần Android API 33+, iOS 16.4+, ChromeDriver phù hợp WebView; không bật tải driver thiếu an toàn.
Set MOBILE_PLATFORM, MOBILE_APP and MOBILE_UDID as in framework README; run `node run.mjs e2e`. / Đặt biến môi trường theo README rồi chạy lệnh.

## 2. Criteria and execution / Tiêu chí và thực thi

| Scenario / Kịch bản                                                  | Expected evidence / Bằng chứng kỳ vọng                                                                                                                                                                                                      |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Invalid login then valid / Đăng nhập sai rồi đúng                    | Error then Home; cart 0→1→0 / Lỗi rồi Home; giỏ 0→1→0                                                                                                                                                                                       |
| Hybrid context / Ngữ cảnh hybrid                                     | WebView title BookCart Help and DOM heading; restore NATIVE_APP / Tiêu đề và DOM; trở lại native                                                                                                                                            |
| Background and resume / Nền và tiếp tục                              | Cart retains 1, app still signed in / Giữ một sách và phiên đăng nhập                                                                                                                                                                       |
| Simulated checkout interruption / Gián đoạn thanh toán giả lập       | Offline disables checkout, preserves cart; online retry confirms once / Offline khóa thanh toán, giữ giỏ; online xác nhận một lần                                                                                                           |
| Notification denial / Từ chối quyền thông báo                        | Fresh install displays OS prompt, denial still permits checkout / Cài mới hiện hộp thoại OS; từ chối vẫn thanh toán                                                                                                                         |
| Optional actual Android connectivity / Kết nối Android thực tùy chọn | With MOBILE_REAL_NETWORK=1 on a single local emulator, observe active network disconnected, restore airplane mode, verify connected and cart preserved / Chỉ emulator cục bộ; mất kết nối, khôi phục airplane mode, kiểm tra kết nối và giỏ |
| Parallel isolated sessions / Phiên song song độc lập                 | Each selected device runs same suite with unique ports and distinct reports / Mỗi thiết bị chạy cùng suite, cổng và báo cáo riêng                                                                                                           |

For actual connectivity, begin with airplane mode off and active network connected; use a disposable emulator only, no physical phone or cloud. If Wi-Fi stays connected in airplane mode, mark the run failed/unsupported and inspect emulator settings; the test restores airplane mode in finally. / Bắt đầu với airplane mode tắt và mạng hoạt động; chỉ emulator dùng thử. Nếu Wi-Fi còn kết nối, đánh dấu lỗi/không hỗ trợ; test phục hồi airplane mode trong finally.

## 3. Parallel / Song song

After building app and booting two authorized same-platform devices, replace UDIDs with actual values. / Thay UDID thật của hai máy cùng nền tảng:

```sh
export MOBILE_DEVICES_JSON='[{"udid":"emulator-5554","systemPort":8200,"webviewDevtoolsPort":9222,"chromedriverPort":9515},{"udid":"emulator-5556","systemPort":8201,"webviewDevtoolsPort":9223,"chromedriverPort":9516}]'
node run.mjs e2e
unset MOBILE_DEVICES_JSON
```

iOS uses each simulator UUID with distinct wdaLocalPort (e.g. 8100, 8101). Never share ports with Appium or another job. / iOS dùng UUID và wdaLocalPort riêng; không dùng chung với Appium hay job khác.

## 4. Optional cloud / Cloud tùy chọn

No paid execution without explicit authorization. Upload your own debug artifact to the provider only after approval (iOS real devices need a separately signed provider-compatible build). Export credentials securely, never commit them. / Không chạy mất phí nếu chưa được duyệt. Upload artifact của bạn sau khi duyệt (iOS thật cần build ký phù hợp); đặt credential bảo mật, không commit.
Set MOBILE_PROVIDER=browserstack or sauce, MOBILE_PLATFORM, MOBILE_DEVICE_NAME, MOBILE_PLATFORM_VERSION, MOBILE_APP=bs://uploaded-id or storage:filename=uploaded.apk, respectively; BrowserStack uses BROWSERSTACK_USERNAME and BROWSERSTACK_ACCESS_KEY; Sauce uses SAUCE_USERNAME and SAUCE_ACCESS_KEY and optional SAUCE_REGION. Unset MOBILE_DEVICES_JSON and MOBILE_REAL_NETWORK. Only after authorization set MOBILE_ALLOW_CLOUD=1 and run the same e2e command. / Sau khi duyệt mới đặt MOBILE_ALLOW_CLOUD=1 rồi chạy. No cloud run has been executed here. / Chưa chạy cloud.

## 5. Evidence and assessment / Bằng chứng và đánh giá

Inspect artifacts/ JUnit, allure-results and failure PNGs under appium-framework. Use your installed Allure CLI to generate HTML: `allure generate artifacts/allure-results --clean -o artifacts/allure-report` (run in appium-framework). Archive reports per run; redact credentials and device identifiers. / Kiểm tra JUnit, Allure, PNG; tạo HTML bằng Allure CLI đã cài, lưu báo cáo riêng mỗi lần và che dữ liệu nhạy cảm.

Submit / Nộp: device/OS matrix, source SHA, configuration test output, actual scenario results (pass/fail/blocked/not run), JUnit/Allure evidence, failure triage, one new regression assertion, and release recommendation. / Ma trận thiết bị, SHA, kết quả test cấu hình, kết quả thật từng kịch bản (đạt/lỗi/chặn/chưa chạy), JUnit/Allure, phân tích lỗi, một assertion mới và khuyến nghị phát hành.
Rubric / Thang điểm: setup and selection 15, core workflow 20, hybrid/lifecycle 20, network/permission 20, parallel isolation 10, evidence and release rationale 15. Release only when all required critical scenarios actually pass on both platforms; unresolved failure or missing device evidence means hold. / Chỉ phát hành khi mọi kịch bản trọng yếu thực sự đạt trên cả hai nền tảng; lỗi chưa xử lý hoặc thiếu bằng chứng thì hoãn. Cloud is optional and never required for a passing local capstone. / Cloud không bắt buộc.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`run.mjs`](run.mjs) — Source or reference / Mã hoặc tài liệu.
<!-- sample-project-files:end -->
