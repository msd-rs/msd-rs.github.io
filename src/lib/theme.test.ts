import { describe, expect, test } from "bun:test";
import {
  computeNextOverride,
  parseStoredTheme,
  resolveTheme,
} from "./theme";

describe("theme state logic", () => {
  test("parseStoredTheme handles valid and invalid storage values", () => {
    expect(parseStoredTheme("light")).toBe("light");
    expect(parseStoredTheme("dark")).toBe("dark");
    expect(parseStoredTheme("light dark")).toBeNull();
    expect(parseStoredTheme("")).toBeNull();
    expect(parseStoredTheme(null)).toBeNull();
  });

  test("resolveTheme follows OS preference when override is null", () => {
    expect(resolveTheme(null, false)).toBe("light");
    expect(resolveTheme(null, true)).toBe("dark");
    expect(resolveTheme("dark", false)).toBe("dark");
    expect(resolveTheme("light", true)).toBe("light");
  });

  test("two-state toggle scenario matches Modern Web Guidance spec", () => {
    // Starting with OS = light (systemPrefersDark = false), no stored override
    let override = parseStoredTheme(null);
    expect(resolveTheme(override, false)).toBe("light");

    // 1. User toggles -> dark differs from system light -> store "dark"
    override = computeNextOverride(override, false);
    expect(override).toBe("dark");
    expect(resolveTheme(override, false)).toBe("dark");

    // 2. OS changes to dark -> stored override stays "dark" (never retroactively deleted)
    expect(resolveTheme(override, true)).toBe("dark");

    // 3. OS changes back to light -> site stays dark because override is preserved
    expect(resolveTheme(override, false)).toBe("dark");

    // 4. User toggles again while OS is light -> target is light, matches OS -> clear override (null)
    override = computeNextOverride(override, false);
    expect(override).toBeNull();
    expect(resolveTheme(override, false)).toBe("light");
  });

  test("two-state toggle starting from OS dark", () => {
    let override = parseStoredTheme(null);
    expect(resolveTheme(override, true)).toBe("dark");

    override = computeNextOverride(override, true);
    expect(override).toBe("light");
    expect(resolveTheme(override, true)).toBe("light");

    override = computeNextOverride(override, true);
    expect(override).toBeNull();
    expect(resolveTheme(override, true)).toBe("dark");
  });
});
