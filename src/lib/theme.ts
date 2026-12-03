export type ThemeOverride = "light" | "dark" | null;
export type ResolvedTheme = "light" | "dark";

export const THEME_STORAGE_KEY = "color-scheme";

/**
 * Parse a persisted localStorage color-scheme value safely.
 */
export function parseStoredTheme(value: string | null): ThemeOverride {
  if (value === "light" || value === "dark") {
    return value;
  }
  return null;
}

/**
 * Resolve the currently rendered theme from an explicit override and OS preference.
 */
export function resolveTheme(
  override: ThemeOverride,
  systemPrefersDark: boolean,
): ResolvedTheme {
  if (override === "light" || override === "dark") {
    return override;
  }
  return systemPrefersDark ? "dark" : "light";
}

/**
 * Compute the next stored override for a two-state theme toggle:
 * 1. Target scheme = opposite of the currently rendered scheme.
 * 2. If target differs from OS preference, store it literally.
 * 3. If target matches OS preference, clear storage (return null) to resume following system.
 */
export function computeNextOverride(
  currentOverride: ThemeOverride,
  systemPrefersDark: boolean,
): ThemeOverride {
  const rendered = resolveTheme(currentOverride, systemPrefersDark);
  const target: ResolvedTheme = rendered === "dark" ? "light" : "dark";
  const systemTheme: ResolvedTheme = systemPrefersDark ? "dark" : "light";
  return target === systemTheme ? null : target;
}

export function readStoredTheme(): ThemeOverride {
  try {
    return parseStoredTheme(window.localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return null;
  }
}

export function persistThemeOverride(override: ThemeOverride): void {
  try {
    if (override === null) {
      window.localStorage.removeItem(THEME_STORAGE_KEY);
    } else {
      window.localStorage.setItem(THEME_STORAGE_KEY, override);
    }
  } catch {
    // Ignore storage access errors (e.g. blocked site data)
  }
}

/**
 * Apply theme override to <meta name="color-scheme"> and <html> .dark class.
 */
export function applyThemeToDom(
  override: ThemeOverride,
  systemPrefersDark: boolean,
): ResolvedTheme {
  const resolved = resolveTheme(override, systemPrefersDark);
  if (typeof document !== "undefined") {
    const meta = document.querySelector<HTMLMetaElement>(
      'meta[name="color-scheme"]',
    );
    if (meta) {
      meta.content = override ?? "light dark";
    }
    document.documentElement.classList.toggle("dark", resolved === "dark");
  }
  return resolved;
}
