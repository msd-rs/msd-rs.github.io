import { describe, expect, test } from "bun:test";
import {
  ALPHA_101_BENCHMARKS,
  BACKTEST_BENCHMARKS,
  CODE_SNIPPETS,
  MSD_BENCHMARKS,
  REPO_LINKS,
} from "./data";
import { detectInitialLang, translations } from "./i18n";

function collectLeafIssues(
  zhVal: unknown,
  enVal: unknown,
  path: string,
  issues: string[],
): void {
  if (typeof zhVal !== typeof enVal) {
    issues.push(`Type mismatch at ${path}: ${typeof zhVal} vs ${typeof enVal}`);
    return;
  }

  if (typeof zhVal === "string" && typeof enVal === "string") {
    if (zhVal.trim().length === 0) {
      issues.push(`Empty zh string at ${path}`);
    }
    if (enVal.trim().length === 0) {
      issues.push(`Empty en string at ${path}`);
    }
    return;
  }

  if (Array.isArray(zhVal) && Array.isArray(enVal)) {
    if (zhVal.length !== enVal.length) {
      issues.push(
        `Array length mismatch at ${path}: ${zhVal.length} vs ${enVal.length}`,
      );
      return;
    }
    for (let i = 0; i < zhVal.length; i++) {
      collectLeafIssues(zhVal[i], enVal[i], `${path}[${i}]`, issues);
    }
    return;
  }

  if (
    zhVal !== null &&
    enVal !== null &&
    typeof zhVal === "object" &&
    typeof enVal === "object"
  ) {
    const zhKeys = Object.keys(zhVal as Record<string, unknown>).sort();
    const enKeys = Object.keys(enVal as Record<string, unknown>).sort();
    if (JSON.stringify(zhKeys) !== JSON.stringify(enKeys)) {
      issues.push(
        `Key mismatch at ${path}: [${zhKeys.join(",")}] vs [${enKeys.join(",")}]`,
      );
      return;
    }
    for (const key of zhKeys) {
      collectLeafIssues(
        (zhVal as Record<string, unknown>)[key],
        (enVal as Record<string, unknown>)[key],
        `${path}.${key}`,
        issues,
      );
    }
  }
}

describe("i18n parity and language detection", () => {
  test("detectInitialLang respects stored preference before navigator language", () => {
    expect(detectInitialLang("en", "zh-CN")).toBe("en");
    expect(detectInitialLang("zh", "en-US")).toBe("zh");
    expect(detectInitialLang(null, "en-US")).toBe("en");
    expect(detectInitialLang(null, "zh-CN")).toBe("zh");
    expect(detectInitialLang(null, "ja-JP")).toBe("zh");
  });

  test("zh and en translations have identical structure and non-empty strings", () => {
    const issues: string[] = [];
    collectLeafIssues(translations.zh, translations.en, "translations", issues);
    expect(issues).toEqual([]);
  });
});

describe("data constants integrity", () => {
  test("repository URLs are valid https links", () => {
    for (const [key, url] of Object.entries(REPO_LINKS)) {
      expect(url.startsWith("https://"), `${key} should use https`).toBe(true);
    }
  });

  test("benchmark datasets and code snippets are populated", () => {
    expect(ALPHA_101_BENCHMARKS.length).toBe(3);
    expect(MSD_BENCHMARKS.length).toBe(3);
    expect(BACKTEST_BENCHMARKS.length).toBe(3);
    for (const snippet of Object.values(CODE_SNIPPETS)) {
      expect(snippet.code.trim().length).toBeGreaterThan(20);
    }
  });
});
