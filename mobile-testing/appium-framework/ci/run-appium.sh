#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
: "${MOBILE_PLATFORM:?set android or ios}"
: "${MOBILE_UDID:?select one authorized emulator/simulator}"
: "${MOBILE_APP:?supply built demo app path}"
: "${RUNNER_TEMP:?isolated runner temporary directory required}"
case "$MOBILE_PLATFORM" in
  android) driver=uiautomator2@4.2.9 ;;
  ios) driver=xcuitest@9.10.5 ;;
  *) echo "Unsupported platform" >&2; exit 2 ;;
esac
[[ -e "$MOBILE_APP" ]] || { echo "Missing native build" >&2; exit 2; }
export APPIUM_HOME="$RUNNER_TEMP/qamaster-appium-home"
export APPIUM_PORT=4723
tools="$RUNNER_TEMP/qamaster-appium-tools"
mkdir -p "$tools" artifacts
npm install --prefix "$tools" --no-audit --no-fund appium@2.19.0
appium="$tools/node_modules/.bin/appium"
"$appium" driver install "$driver"
"$appium" --address 127.0.0.1 --port "$APPIUM_PORT" > artifacts/appium.log 2>&1 &
server=$!
trap 'kill "$server" 2>/dev/null || true; wait "$server" 2>/dev/null || true' EXIT
node ci/wait-for-appium.mjs
npm run e2e
