// MIT: illustrative, dependency-free BookCart test oracle; no device or network.
export function evaluate(c) {
  const result = [];
  const platform = c.platformName;
  if (!['Android', 'iOS'].includes(platform)) result.push('platform');
  if (c['appium:automationName'] !== (platform === 'Android' ? 'UiAutomator2' : 'XCUITest'))
    result.push('driver');
  if (!(platform === 'Android' ? /\.apk$/i : /\.(app|ipa)$/i).test(c['appium:app'] ?? ''))
    result.push('app');
  if (typeof c['appium:udid'] !== 'string' || !c['appium:udid'].trim()) result.push('device');
  if (Object.keys(c).some((k) => k !== 'platformName' && !k.includes(':'))) result.push('prefix');
  return result;
}
