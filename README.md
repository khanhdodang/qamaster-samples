# qamaster-samples

Runnable sample projects for the QA Masterclass app, kept in one public repository with one directory per academy. Every sample is original work and is covered by the MIT license in [LICENSE](LICENSE).

## Try a free Playwright lab / Thử bài thực hành Playwright miễn phí

[Practice accessible locators and selector contracts](https://github.com/khanhdodang/qamaster-samples/blob/main/playwright/lessons/116-accessible-locators-and-selector-contracts/README.md).

**Continue learning free / Học tiếp miễn phí:** [Google Play](https://play.google.com/store/apps/details?id=store.qamaster) · [App Store](https://apps.apple.com/app/id6852329428).

## Layout

```
<academy>/lessons/<lesson-id>-<slug>/   one self-contained runnable project per lesson
examples.json                           index of the samples that exist in this repository
.github/workflows/validate.yml          CI that installs and runs each sample
```

The [examples.json](examples.json) index lists 80 Playwright web and API lesson projects. Additional academies provide independent projects, grouped labs, and separate lab indexes. Source availability is not execution verification. Follow each README for the required tools, actual run command, expected result and evidence limits.

## Project directory / Danh mục dự án

Each project guide links to its own files. See the [sample project standard](docs/SAMPLE_PROJECT_STANDARD.md) for the bilingual README and code conventions. Counts below are README guides, not individual lectures or verified runs.

| Area / Nhóm                                 | Guides / Hướng dẫn |
| ------------------------------------------- | -----------------: |
| [accessibility](accessibility/)             |                  4 |
| [ai-quality](ai-quality/)                   |                 50 |
| [api](api/)                                 |                  4 |
| [manual-testing](manual-testing/)           |                  1 |
| [mobile-testing](mobile-testing/)           |                 46 |
| [performance](performance/)                 |                 32 |
| [playwright](playwright/)                   |                 81 |
| [programming](programming/)                 |                  4 |
| [quality-engineering](quality-engineering/) |                  2 |
| [security](security/)                       |                  5 |
| [testing](testing/)                         |                  1 |

Total: 230 project and lab guides. / Tổng: 230 hướng dẫn dự án và bài thực hành.

## Run a sample

The following Playwright example requires Node.js 22 or newer. Other examples may require Python, Java, a supported browser, or native tooling; use their own README.

```sh
cd playwright/lessons/116-accessible-locators-and-selector-contracts
npm ci
npx playwright install chromium
npx playwright test
```

Samples use synthetic pages, intercepted requests or local loopback servers. No production credentials are needed.

## How the app pins a sample

The QA Masterclass app lists each sample in its `src/data/samples.json` manifest with the repository `khanhdodang/qamaster-samples`, the sample `path`, and a `pinnedRef`: the full 40-character commit SHA the sample was verified at. Links are built from the SHA, never from a branch, so a later change here cannot alter what a lesson points to.

## Offline

The core app does not depend on this repository. All lessons and code snippets ship inside the app and work without network access; these samples are an optional extra.

## Source coverage milestone

The web/API index contains 40 web projects (116–155) and 40 API projects (196–235). App integration and execution status must be checked against each immutable app pin and its actual verification evidence.

## Performance foundation labs

Ten dependency-free calculation labs are indexed in [performance/labs.json](performance/labs.json). Canonical app lesson mapping and runtime verification are pending. These are synthetic calculations, not load tests.

## Practical k6 labs

Five additional labs provide a local demo server and four bounded k6 scripts. Install k6 separately; follow each lab README. Only loopback traffic is configured. Tool versions and execution remain unverified.

## Mobile testing companions

- [Device matrix](mobile-testing/device-matrix/README.md) — lesson 402, synthetic coverage planning.
- [Offline synchronization and lost acknowledgement](mobile-testing/offline-sync/README.md) — lesson 405, loopback retry and conflict exercise. Local Node tests passed; physical device behavior remains unverified.

The [mobile lab index](mobile-testing/labs.json) now contains 40 labs: 2 original companions, 16 manual-testing oracles and 22 additional manual/automation-design oracles. Run all with `node mobile-testing/run-labs.mjs` from the repository root (Node 22+). Each new folder has bilingual instructions, a worked model, four executable checks and an authorized-device follow-up. Node 24.24.0 local verification: 159/159 tests passed (88 new + 71 previous); see [verification](mobile-testing/VERIFICATION.md). These are synthetic models and a loopback fixture, not native device or Appium results. App mapping must use the squash commit SHA and retain pinned status pending broader acceptance.

- [Install and upgrade migration / Cài đặt và di chuyển khi nâng cấp](mobile-testing/install-upgrade-migration/README.md) — lesson 403
- [Permission denial and recovery / Từ chối quyền và khôi phục](mobile-testing/permission-recovery/README.md) — lesson 404
- [Lifecycle and pending checkout / Vòng đời và thanh toán đang chờ](mobile-testing/lifecycle-pending-request/README.md) — lesson 406
- [Orientation and viewport evidence / Bằng chứng xoay và vùng hiển thị](mobile-testing/responsive-evidence/README.md) — lesson 407
- [Cold, warm and hot startup evidence / Bằng chứng khởi động cold, warm và hot](mobile-testing/startup-path-metrics/README.md) — lesson 685
- [Gesture boundary and hit targets / Ranh giới cử chỉ và vùng chạm](mobile-testing/gesture-contract/README.md) — lesson 691
- [Notification inbox deduplication / Loại trùng hộp thông báo](mobile-testing/notification-dedup/README.md) — lesson 693
- [Validated deep link routing / Điều hướng deep link đã xác minh](mobile-testing/deep-link-routing/README.md) — lesson 694
- [Localization and money formatting / Bản địa hóa và định dạng tiền](mobile-testing/localized-money/README.md) — lesson 695
- [Uninstall and reinstall state / Trạng thái gỡ và cài lại](mobile-testing/reinstall-state-policy/README.md) — lesson 697
- [Mobile keyboard input boundaries / Biên đầu vào bàn phím di động](mobile-testing/quantity-boundaries/README.md) — lesson 704
- [Checkout state transitions / Chuyển trạng thái thanh toán](mobile-testing/checkout-transitions/README.md) — lesson 705
- [Evidence correlation without sensitive fields / Tương quan bằng chứng không dữ liệu nhạy cảm](mobile-testing/evidence-correlation/README.md) — lesson 708
- [Mobile release readiness gate / Điều kiện sẵn sàng phát hành di động](mobile-testing/mobile-release-gate/README.md) — lesson 709
- [Synthetic storage privacy policy / Chính sách riêng tư lưu trữ giả lập](mobile-testing/privacy-storage-policy/README.md) — lesson 711
- [Accessibility control evidence / Bằng chứng truy cập nút điều khiển](mobile-testing/accessibility-control-evidence/README.md) — lesson 714

- [Mobile resource budget / Ngân sách tài nguyên di động](mobile-testing/resource-budget/README.md) — lesson 408
- [Risk-ranked mobile test selection / Chọn ca kiểm thử di động theo rủi ro](mobile-testing/risk-sampling/README.md) — lesson 684
- [OS and device compatibility gaps / Khoảng trống tương thích OS và thiết bị](mobile-testing/compatibility-evidence/README.md) — lesson 696
- [ADB target selection and command plan / Chọn thiết bị ADB và lập lệnh](mobile-testing/adb-target-selection/README.md) — lesson 700
- [Correlating filtered Logcat evidence / Tương quan bằng chứng Logcat đã lọc](mobile-testing/logcat-correlation/README.md) — lesson 701
- [Time-boxed mobile exploratory charter / Charter khám phá di động giới hạn thời gian](mobile-testing/exploratory-charter/README.md) — lesson 706
- [Isolated mobile test accounts / Tài khoản kiểm thử di động cô lập](mobile-testing/test-account-allocation/README.md) — lesson 707
- [TalkBack focus-order evidence / Bằng chứng thứ tự tiêu điểm TalkBack](mobile-testing/talkback-focus-order/README.md) — lesson 712
- [VoiceOver modal focus restoration / Khôi phục tiêu điểm modal VoiceOver](mobile-testing/voiceover-modal-focus/README.md) — lesson 713
- [Appium server health response / Phản hồi sức khỏe máy chủ Appium](mobile-testing/appium-health-contract/README.md) — lesson 716
- [W3C mobile capability contract / Hợp đồng capability di động W3C](mobile-testing/capability-contract/README.md) — lesson 724
- [Session lifecycle and cleanup / Vòng đời session và dọn dẹp](mobile-testing/session-cleanup/README.md) — lesson 725
- [Stable accessibility locator contract / Hợp đồng locator accessibility ổn định](mobile-testing/locator-uniqueness/README.md) — lesson 726
- [Explicit wait and timeout budget / Chờ tường minh và ngân sách timeout](mobile-testing/explicit-wait-budget/README.md) — lesson 732
- [Bounded scroll-to-element algorithm / Thuật toán cuộn tìm phần tử có giới hạn](mobile-testing/bounded-scroll/README.md) — lesson 734
- [Hybrid WebView context selection / Chọn context WebView lai](mobile-testing/hybrid-context-routing/README.md) — lesson 742
- [Parallel mobile driver port plan / Kế hoạch port driver di động song song](mobile-testing/parallel-port-plan/README.md) — lesson 744
- [Mobile network fault recovery policy / Chính sách khôi phục lỗi mạng di động](mobile-testing/network-fault-policy/README.md) — lesson 747
- [Mobile flaky-run triage / Phân loại lượt chạy di động không ổn định](mobile-testing/flaky-run-triage/README.md) — lesson 748
- [Device fixture setup and cleanup isolation / Cô lập fixture thiết bị khi setup và cleanup](mobile-testing/fixture-isolation/README.md) — lesson 753
- [Mobile result and artifact completeness / Độ đầy đủ kết quả và artifact di động](mobile-testing/artifact-completeness/README.md) — lesson 758
- [Device lab capacity and wave planning / Lập năng lực lab thiết bị và đợt chạy](mobile-testing/device-capacity-plan/README.md) — lesson 764

## Optional programming practice

- [Python and Java contract validation](programming/contract-validation/README.md) — original bilingual exercise, standard libraries only, no canonical lecture ID assigned. Local Python tests and Java assertions passed. App integration requires approval.

## AI Quality Engineering practice

- [Evaluation gate](ai-quality/evaluation-gate/README.md) — lesson 340, synthetic versioned case dataset and fail-closed critical gate. Local execution and four tests passed; live model and app publication not verified.
- [AI release evaluation pipeline capstone / Capstone pipeline đánh giá phát hành AI](ai-quality/ci-release-capstone/README.md) — lessons 505, 866, 867. Version-bound golden fixture, baseline/candidate regression, critical and per-risk gates, exact classroom review; 12 local tests and ten CLI scenarios passed. Mock evidence only; no deployment or external AI calls.
- [Mobile AI-assisted evidence review / Rà soát bằng chứng kiểm thử di động với AI hỗ trợ](ai-quality/mobile-evidence-review/README.md) — lesson 817, with mobile companion topics 708/748/758. Six-case synthetic device/build matrix, eight mock claims with exact citations, missing/conflicting evidence and raw-field exclusion. 13 local tests passed; no native or live AI execution.

### Runnable offline agent projects (#66)

[Agent project index and verification](ai-quality/agents/README.md). Ten TypeScript projects with a shared deterministic mock-tool runtime; no external model/API, real writes, cloud sessions or credentials. Node 24+, no dependencies. Local 46/46 agent tests and 4/4 existing evaluation-gate tests passed; strict TypeScript also passed using installed compiler.

- [Requirements ambiguity agent / Agent phân tích yêu cầu mơ hồ](ai-quality/agents/requirements-agent/README.md) — lesson 804
- [Risk-driven test design agent / Agent thiết kế ca kiểm thử theo rủi ro](ai-quality/agents/test-design-agent/README.md) — lesson 810
- [API automation evidence agent / Agent bằng chứng tự động hóa API](ai-quality/agents/automation-agent/README.md) — lesson 816
- [Failure classification agent / Agent phân loại lỗi](ai-quality/agents/failure-classifier-agent/README.md) — lesson 823
- [Defect triage and evidence agent / Agent phân loại bug và bằng chứng](ai-quality/agents/defect-triage-agent/README.md) — lesson 826
- [Regression impact selection agent / Agent chọn hồi quy theo tác động](ai-quality/agents/regression-selection-agent/README.md) — lesson 838
- [Requirement coverage gap agent / Agent phát hiện khoảng trống bao phủ](ai-quality/agents/coverage-agent/README.md) — lesson 814
- [Performance evidence analysis agent / Agent phân tích bằng chứng hiệu năng](ai-quality/agents/performance-agent/README.md) — lesson 850
- [AI evaluation regression agent / Agent hồi quy đánh giá AI](ai-quality/agents/ai-evaluation-agent/README.md) — lesson 849
- [Release readiness and approval agent / Agent đánh giá sẵn sàng phát hành và phê duyệt](ai-quality/agents/release-readiness-agent/README.md) — lesson 842

## Security testing practice

- [Authorization matrix](security/authorization-matrix/README.md) — lesson 432, original synthetic in-memory service and eleven positive/negative policy tests. Locally executed; no real system tested. App publication gated by #65.

## JMeter, Locust and monitoring companions

- [JMeter health smoke](performance/labs/jmeter-health-smoke/README.md): bounded loopback JMX and CSV gate (lesson 423). Python XML/gate tests passed; JMeter execution unverified.
- [Locust shopping smoke](performance/labs/locust-shopping-smoke/README.md): bounded loopback workload (lesson 424). Pure Python assertions and local fixture checked; Locust execution unverified.
- [Monitoring window analysis](performance/labs/monitoring-window-analysis/README.md): synthetic aligned windows, limits and hypotheses (lesson 427). Three local Node tests passed; not production telemetry.

## Native BookCart framework (#64)

[Android and iOS demo + Appium/WebdriverIO](mobile-testing/appium-framework/README.md): native source, one cross-platform E2E scenario, pinned npm dependencies, checked TypeScript and local capability tests. Native builds and E2E execution are not verified. The 40 existing lab models remain unchanged.
