# Mobile practical lab verification (#64)

2026-12-21 — exact source, Node v24.24.0, local isolated workspace. Command: `node mobile-testing/run-labs.mjs`.

- 40 indexed labs; 159/159 passing tests, 0 failures. Additional 22 labs × four checks = 88. Previous 16 labs × four checks = 64. Existing device matrix five and offline synchronization two = seven. All model fixtures are synthetic; the existing sync fixture only binds loopback. No production targets or customer data.
- All 38 model lab folders each contain complete `model.mjs`, `model.test.mjs`, bilingual README with task, expected output, solution, exercise and device follow-up. Standalone dependency-free execution. The suite runner validates unique IDs/paths and uses Node's test runner without invoking shell commands from metadata.
- Verified: model oracle behavior, input validation and stated fixture outcomes. Not verified: actual native Android/iOS permissions, lifecycle, notifications, layouts, assistive technology, signatures, secure stores, Appium, cloud sessions, CI workflow or actual physical devices. No fabricated screenshots. The in-app source status remains pinned pending the broader execution acceptance policy.

| Lesson | Lab | Local checks |
| ---: | --- | ---: |
| 402 | Device matrix (existing) | 5 |
| 405 | Offline synchronization (existing) | 2 |
| 403 | Install and upgrade migration | 4 |
| 404 | Permission denial and recovery | 4 |
| 406 | Lifecycle and pending checkout | 4 |
| 407 | Orientation and viewport evidence | 4 |
| 685 | Cold, warm and hot startup evidence | 4 |
| 691 | Gesture boundary and hit targets | 4 |
| 693 | Notification inbox deduplication | 4 |
| 694 | Validated deep link routing | 4 |
| 695 | Localization and money formatting | 4 |
| 697 | Uninstall and reinstall state | 4 |
| 704 | Mobile keyboard input boundaries | 4 |
| 705 | Checkout state transitions | 4 |
| 708 | Evidence correlation without sensitive fields | 4 |
| 709 | Mobile release readiness gate | 4 |
| 711 | Synthetic storage privacy policy | 4 |
| 714 | Accessibility control evidence | 4 |

| 408 | Mobile resource budget | 4 |
| 684 | Risk-ranked mobile test selection | 4 |
| 696 | OS and device compatibility gaps | 4 |
| 700 | ADB target selection and command plan | 4 |
| 701 | Correlating filtered Logcat evidence | 4 |
| 706 | Time-boxed mobile exploratory charter | 4 |
| 707 | Isolated mobile test accounts | 4 |
| 712 | TalkBack focus-order evidence | 4 |
| 713 | VoiceOver modal focus restoration | 4 |
| 716 | Appium server health response | 4 |
| 724 | W3C mobile capability contract | 4 |
| 725 | Session lifecycle and cleanup | 4 |
| 726 | Stable accessibility locator contract | 4 |
| 732 | Explicit wait and timeout budget | 4 |
| 734 | Bounded scroll-to-element algorithm | 4 |
| 742 | Hybrid WebView context selection | 4 |
| 744 | Parallel mobile driver port plan | 4 |
| 747 | Mobile network fault recovery policy | 4 |
| 748 | Mobile flaky-run triage | 4 |
| 753 | Device fixture setup and cleanup isolation | 4 |
| 758 | Mobile result and artifact completeness | 4 |
| 764 | Device lab capacity and wave planning | 4 |

Learners should use only authorized sandbox builds and data for the separately labeled manual follow-ups. The synthetic acceptance contracts are examples, not universal OS guarantees.
