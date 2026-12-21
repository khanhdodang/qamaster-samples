#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
# Select a single available iPhone simulator deterministically in this isolated worker.
MOBILE_UDID="$(xcrun simctl list devices available -j | node -e 'let s="";process.stdin.on("data",d=>s+=d);process.stdin.on("end",()=>{const ds=Object.entries(JSON.parse(s).devices).filter(([k])=>k.includes("iOS")).sort(([a],[b])=>b.localeCompare(a,"en",{numeric:true})).flatMap(([,v])=>v.filter(d=>d.isAvailable&&d.name.startsWith("iPhone")));if(!ds.length)process.exit(2);process.stdout.write(ds[0].udid)})')"
export MOBILE_PLATFORM=ios MOBILE_UDID
trap 'xcrun simctl shutdown "$MOBILE_UDID" 2>/dev/null || true' EXIT
xcrun simctl boot "$MOBILE_UDID" 2>/dev/null || true
xcrun simctl bootstatus "$MOBILE_UDID" -b
(cd ios && xcodegen generate)
xcodebuild -project ios/BookCart.xcodeproj -scheme BookCart -configuration Debug -sdk iphonesimulator -destination "id=$MOBILE_UDID" -derivedDataPath ios/build build
export MOBILE_APP="$PWD/ios/build/Build/Products/Debug-iphonesimulator/BookCart.app"
bash ci/run-appium.sh
