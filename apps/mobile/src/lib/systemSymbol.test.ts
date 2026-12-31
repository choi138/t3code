import { expect, it } from "vite-plus/test";

import { systemSymbol } from "./systemSymbol";

it("replaces a symbol only on an iOS that lacks it", () => {
  expect(systemSymbol("flask", "ios", "16.7.12")).toBe("testtube.2");
  expect(systemSymbol("folder", "ios", "16.7.12")).toBe("folder");
  expect(systemSymbol("flask", "ios", "17.0")).toBe("flask");
  expect(systemSymbol("flask", "android", 9)).toBe("flask");
});
