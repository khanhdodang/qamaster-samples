# BookCart native automation / Tự động hóa native BookCart

Original synthetic, offline demo apps (Android Java and iOS SwiftUI) share stable accessibility identifiers and WebdriverIO TypeScript scenarios. No real accounts or secrets. Local Appium by default; cloud sessions require explicit cost authorization. Native builds and E2E are not verified by the author of this change; the configuration unit tests are not device evidence.

Ứng dụng mẫu Android Java và iOS SwiftUI gốc, dữ liệu giả lập, chạy offline; cùng accessibility ID và các bài kiểm thử WebdriverIO TypeScript. Không dùng tài khoản thật hay bí mật. Mặc định Appium cục bộ; cloud cần duyệt chi phí. Chưa xác minh build native hoặc E2E; test cấu hình không phải bằng chứng chạy thiết bị.

## Install / Cài đặt

Node 22+, npm; separate Appium installation in an isolated tools folder:

```sh
npm ci
npm run typecheck
npm test
npx --yes appium@2.19.0 driver install uiautomator2@4.2.9
# macOS only, Xcode compatible with your simulator:
npx --yes appium@2.19.0 driver install xcuitest@9.10.5
npx --yes appium@2.19.0 --address 127.0.0.1 --port 4723
```

Keep server running in a separate terminal. Only select an authorized emulator/simulator. / Giữ server ở terminal riêng; chỉ chọn thiết bị giả lập được phép.

### Android

Install Android SDK 35, JDK 17, Gradle 8.9 and create an emulator in Android Studio. / Cài SDK 35, JDK 17, Gradle 8.9 và tạo máy ảo.

```sh
cd android
gradle :app:assembleDebug
cd ..
adb devices
export MOBILE_PLATFORM=android
export MOBILE_UDID=emulator-5554 # replace with actual selected device
export MOBILE_APP="$PWD/android/app/build/outputs/apk/debug/app-debug.apk"
npm run e2e
```

### iOS (macOS only)

Install Xcode, an iOS 16+ simulator runtime and XcodeGen (brew install xcodegen). Open/boot a simulator and replace SIMULATOR_UUID with its actual ID. / Cài Xcode, simulator iOS 16+ và XcodeGen; thay UUID thật.

```sh
cd ios
xcodegen generate
xcrun simctl list devices booted
xcodebuild -project BookCart.xcodeproj -scheme BookCart -configuration Debug -sdk iphonesimulator -destination 'id=SIMULATOR_UUID' -derivedDataPath build build
cd ..
export MOBILE_PLATFORM=ios
export MOBILE_UDID=SIMULATOR_UUID
export MOBILE_APP="$PWD/ios/build/Build/Products/Debug-iphonesimulator/BookCart.app"
npm run e2e
```

## Exercise and solution / Bài tập và lời giải

Predict the result of invalid sign-in, valid sign-in, adding a book, checkout, empty cart and sign-out. Open src/bookcart.ts and test/bookcart.e2e.ts; each action uses accessibility ID plus explicit assertions. Expected: invalid error appears, valid sign-in shows home, cart changes 0→1→0, order confirmation appears, login returns. Add a separate empty-cart disabled assertion before adding the book and rerun. Verify JUnit in artifacts/ and screenshot after a deliberate failure, then restore the correct test. Never claim a pass without actual output.

Dự đoán kết quả khi đăng nhập sai, đúng, thêm sách, thanh toán, giỏ trống và đăng xuất. Đọc src/bookcart.ts và test/bookcart.e2e.ts; các thao tác dùng accessibility ID và assertion tường minh. Kỳ vọng: lỗi đăng nhập xuất hiện, đăng nhập đúng mở trang chủ, giỏ đổi 0→1→0, xác nhận đơn hàng hiện, quay lại đăng nhập. Thêm assertion nút thanh toán bị vô hiệu khi giỏ trống và chạy lại. Kiểm tra JUnit trong artifacts/ và ảnh khi chủ động gây lỗi, sau đó khôi phục test đúng. Không tuyên bố đạt nếu chưa có kết quả thực.

## Troubleshooting / Khắc phục sự cố

For session failure, verify server address, installed driver, explicit device and artifact path. For locator failure, inspect the accessibility tree with Appium Inspector; do not replace assertions with sleeps. iOS requires Xcode and simulator; physical signing is outside this sample. / Nếu lỗi session, kiểm tra server, driver, thiết bị và đường dẫn app; nếu lỗi locator, kiểm tra cây accessibility bằng Inspector, không thay assertion bằng sleep. iOS cần Xcode và simulator; ký thiết bị thật ngoài phạm vi.

## Native CI / CI native

The manually dispatched native-mobile workflow in this repository uses an Android emulator worker and macOS iPhone simulator worker. Both build the included source, install the pinned Appium driver in an isolated runner directory, run the same tests and retain JUnit, failure screenshots and Appium logs. Execute from GitHub Actions only when you intentionally authorize runner cost; no production devices or services are used. The workflow has not been executed here.

Workflow native-mobile chạy thủ công dùng worker emulator Android và worker simulator iPhone macOS. Cả hai build source mẫu, cài driver Appium đã ghim trong thư mục runner cô lập, chạy cùng test và giữ JUnit, ảnh lỗi, log Appium. Chỉ chạy khi chủ động duyệt chi phí runner; không dùng thiết bị hay dịch vụ production. Chưa chạy workflow ở môi trường này.

## Advanced capstone / Đồ án nâng cao

See [bilingual capstone](../bookcart-capstone/README.md) for executable runner, isolated parallel devices, opt-in real Android emulator connectivity interruption, permission denial, lifecycle, hybrid WebView, cloud preflight and release evidence. Android API 33+ and iOS 16.4+ recommended; freshly installed debug build and matching ChromeDriver required. / Xem đồ án song ngữ để chạy, tách cổng song song, thử ngắt kết nối emulator Android có kiểm soát, từ chối quyền, vòng đời, WebView, kiểm tra cloud và bằng chứng release. Dùng Android API 33+ và iOS 16.4+, app debug cài mới và ChromeDriver tương thích. Native runs have not been executed in this change. / Chưa chạy native trong thay đổi này.

## Project files / Tệp dự án

<!-- sample-project-files:start -->

- [`package.json`](package.json) — Configuration / Cấu hình.
- [`tsconfig.json`](tsconfig.json) — Configuration / Cấu hình.
- [`wdio.conf.ts`](wdio.conf.ts) — Source or reference / Mã hoặc tài liệu.
- [`android/`](android/) — Project files / Tệp liên quan.
- [`ci/`](ci/) — Project files / Tệp liên quan.
- [`ios/`](ios/) — Project files / Tệp liên quan.
- [`src/`](src/) — Project files / Tệp liên quan.
- [`test/`](test/) — Project files / Tệp liên quan.
<!-- sample-project-files:end -->
