#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mapfile -t devices < <(adb devices | awk '$2=="device" {print $1}')
[[ "${#devices[@]}" -eq 1 ]] || { echo "Exactly one online test emulator required" >&2; exit 2; }
[[ "${devices[0]}" == emulator-* ]] || { echo "Expected an emulator" >&2; exit 2; }
export MOBILE_PLATFORM=android MOBILE_UDID="${devices[0]}"
export MOBILE_APP="$PWD/android/app/build/outputs/apk/debug/app-debug.apk"
bash ci/run-appium.sh
