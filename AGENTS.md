# Repository contributor instructions

This is the canonical public sample repository for QA Masterclass. Keep runnable examples here, with self-contained instructions, synthetic or authorized local fixtures, focused tests, and no credentials or personal data. Maintain existing paths and immutable commit references used by the app. Distinguish runnable source from actually executed verification.

## Temporary CI quota policy (store.qamaster #1178)

Until the repository owner explicitly resumes CI:

- Include `[skip ci]` in every implementation commit and squash merge commit title.
- Do not manually dispatch or rerun GitHub Actions, or start paid cloud builds.
- Run applicable sample tests locally and record actual results; report unavailable dependencies, native hardware or other unverified checks.
- Respect branch protection and required approvals; if a required check blocks a merge, leave the PR pending rather than bypassing it.
- Preserve the existing validation and native-mobile workflows. Their current trigger definitions only use push/pull_request and manual workflow_dispatch, so skip markers plus no manual dispatch suffice. Review any future scheduled, workflow_run, or pull_request_target triggers separately.

To resume CI, obtain explicit owner approval, remove this temporary policy in both QA Masterclass repositories, restore the app security cron documented in its workflow, and run the appropriate checks with normal repository controls.
