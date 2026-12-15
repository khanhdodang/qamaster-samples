# qamaster-samples

Runnable sample projects for the QA Masterclass app, kept in one public repository with one directory per academy. Every sample is original work and is covered by the MIT license in [LICENSE](LICENSE).

## Layout

```
<academy>/lessons/<lesson-id>-<slug>/   one self-contained runnable project per lesson
examples.json                           index of the samples that exist in this repository
.github/workflows/validate.yml          CI that installs and runs each sample
```

Currently available:

| Academy | Sample | Lesson |
| --- | --- | --- |
| `playwright/` | `lessons/116-accessible-locators-and-selector-contracts` | 116 |
| `playwright/` | `lessons/117-assertions-and-auto-waiting` | 117 |
| `playwright/` | `lessons/118-browser-contexts-and-page-lifecycle` | 118 |
| `playwright/` | `lessons/119-reliable-form-workflows` | 119 |

Other academies are not added yet. `examples.json` lists only samples that actually exist.

## Run a sample

Requires Node.js 22 or newer.

```sh
cd playwright/lessons/116-accessible-locators-and-selector-contracts
npm ci
npx playwright install chromium
npx playwright test
```

The sample opens a local `data:` URL page, so it makes no network calls and needs no secrets or credentials.

## How the app pins a sample

The QA Masterclass app lists each sample in its `src/data/samples.json` manifest with the repository `khanhdodang/qamaster-samples`, the sample `path`, and a `pinnedRef`: the full 40-character commit SHA the sample was verified at. Links are built from the SHA, never from a branch, so a later change here cannot alter what a lesson points to.

## Offline

The core app does not depend on this repository. All lessons and code snippets ship inside the app and work without network access; these samples are an optional extra.
