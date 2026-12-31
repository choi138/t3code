/** SF Symbols added in iOS 17, with the closest symbol iOS 16 has. */
const IOS_16_SYMBOLS: Readonly<Record<string, string>> = {
  "bubble.left.and.text.bubble.right": "bubble.left.and.bubble.right",
  flask: "testtube.2",
};

/** UIKit draws nothing for a symbol the running iOS lacks, so this names one it has. */
export function systemSymbol(name: string, os: string, version: number | string): string {
  const before17 = os === "ios" && Number.parseInt(String(version), 10) < 17;
  return (before17 ? IOS_16_SYMBOLS[name] : undefined) ?? name;
}
