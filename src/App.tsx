import { useEffect, useState } from "react";
import "./index.css";
import { AiWorkflowSection } from "@/components/AiWorkflowSection";
import { ArchitectureSection } from "@/components/ArchitectureSection";
import { BenchmarksSection } from "@/components/BenchmarksSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { QuickstartSection } from "@/components/QuickstartSection";
import {
  detectInitialLang,
  saveLang,
  translations,
  type Lang,
} from "@/lib/i18n";
import {
  applyThemeToDom,
  computeNextOverride,
  parseStoredTheme,
  persistThemeOverride,
  readStoredTheme,
  THEME_STORAGE_KEY,
  type ThemeOverride,
} from "@/lib/theme";

function getSystemPrefersDark(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) {
    return false;
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function App() {
  const [lang, setLang] = useState<Lang>(() => detectInitialLang());
  const [themeOverride, setThemeOverride] = useState<ThemeOverride>(() =>
    typeof window !== "undefined" ? readStoredTheme() : null,
  );
  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(() =>
    getSystemPrefersDark(),
  );

  const t = translations[lang];
  const resolvedTheme = applyThemeToDom(themeOverride, systemPrefersDark);

  useEffect(() => {
    document.documentElement.lang = t.meta.htmlLang;
    document.title = t.meta.title;
  }, [t.meta.htmlLang, t.meta.title]);

  useEffect(() => {
    applyThemeToDom(themeOverride, systemPrefersDark);
  }, [themeOverride, systemPrefersDark]);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) {
      return;
    }
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleMediaChange = (event: MediaQueryListEvent) => {
      // Never delete stored themeOverride when OS changes to match it
      setSystemPrefersDark(event.matches);
    };
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === THEME_STORAGE_KEY) {
        setThemeOverride(parseStoredTheme(event.newValue));
      }
    };

    media.addEventListener("change", handleMediaChange);
    window.addEventListener("storage", handleStorageChange);
    return () => {
      media.removeEventListener("change", handleMediaChange);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  function handleToggleLang() {
    setLang((prev) => {
      const next: Lang = prev === "zh" ? "en" : "zh";
      saveLang(next);
      return next;
    });
  }

  function handleToggleTheme() {
    const nextOverride = computeNextOverride(themeOverride, systemPrefersDark);
    setThemeOverride(nextOverride);
    persistThemeOverride(nextOverride);
  }

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <a
        href="#main-content"
        className="visually-hidden fixed left-4 top-4 z-50 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-brand-foreground shadow-md"
      >
        {t.skipLink}
      </a>

      <Navbar
        t={t}
        lang={lang}
        onToggleLang={handleToggleLang}
        resolvedTheme={resolvedTheme}
        onToggleTheme={handleToggleTheme}
      />

      <main id="main-content" tabIndex={-1}>
        <Hero t={t} />
        <ArchitectureSection t={t} />
        <ProjectsSection t={t} />
        <AiWorkflowSection t={t} />
        <BenchmarksSection t={t} />
        <QuickstartSection t={t} />
      </main>

      <Footer t={t} />
    </div>
  );
}

export default App;
