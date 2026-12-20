# qamaster-samples

Runnable sample projects for the QA Masterclass app, kept in one public repository with one directory per academy. Every sample is original work and is covered by the MIT license in [LICENSE](LICENSE).

## Layout

```
<academy>/lessons/<lesson-id>-<slug>/   one self-contained runnable project per lesson
examples.json                           index of the samples that exist in this repository
.github/workflows/validate.yml          CI that installs and runs each sample
```

Currently available: 40 indexed web testing projects for lessons 116–155 and 40 API testing projects for lessons 196–235. See [examples.json](examples.json) for exact paths. Source availability is not execution verification; newer samples remain unverified and app links remain planned. Other sample blocks are not added yet. Some samples require additional browsers, baseline creation or special commands; follow each README.

## Run a sample

Requires Node.js 22 or newer.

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

The sample index now contains 40 web projects (116–155) and 40 API projects (196–235). Source presence is not runtime verification. App manifest pinning, dependency and fixture corrections, and full execution evidence remain pending.

## Performance foundation labs

Ten dependency-free calculation labs are indexed in [performance/labs.json](performance/labs.json). Canonical app lesson mapping and runtime verification are pending. These are synthetic calculations, not load tests.

## Practical k6 labs

Five additional labs provide a local demo server and four bounded k6 scripts. Install k6 separately; follow each lab README. Only loopback traffic is configured. Tool versions and execution remain unverified.

## Mobile testing companions

- [Device matrix](mobile-testing/device-matrix/README.md) — lesson 402, synthetic coverage planning.
- [Offline synchronization and lost acknowledgement](mobile-testing/offline-sync/README.md) — lesson 405, loopback retry and conflict exercise. Local Node tests passed; physical device behavior remains unverified. App integration pending approval.

## Optional programming practice

- [Python and Java contract validation](programming/contract-validation/README.md) — original bilingual exercise, standard libraries only, no canonical lecture ID assigned. Local Python tests and Java assertions passed. App integration requires approval.

## AI Quality Engineering practice

- [Evaluation gate](ai-quality/evaluation-gate/README.md) — lesson 340, synthetic versioned case dataset and fail-closed critical gate. Local execution and four tests passed; live model and app publication not verified.

## Security testing practice

- [Authorization matrix](security/authorization-matrix/README.md) — lesson 432, original synthetic in-memory service and eleven positive/negative policy tests. Locally executed; no real system tested. App publication gated by #65.


## JMeter, Locust and monitoring companions

- [JMeter health smoke](performance/labs/jmeter-health-smoke/README.md): bounded loopback JMX and CSV gate (lesson 423). Python XML/gate tests passed; JMeter execution unverified.
- [Locust shopping smoke](performance/labs/locust-shopping-smoke/README.md): bounded loopback workload (lesson 424). Pure Python assertions and local fixture checked; Locust execution unverified.
- [Monitoring window analysis](performance/labs/monitoring-window-analysis/README.md): synthetic aligned windows, limits and hypotheses (lesson 427). Three local Node tests passed; not production telemetry.
