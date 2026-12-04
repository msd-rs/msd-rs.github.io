import { useEffect, useState } from "react";
import { AiWorkflowSection } from "@/components/AiWorkflowSection";
import { ArchitectureSection } from "@/components/ArchitectureSection";
import { BenchmarksSection } from "@/components/BenchmarksSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { QuickstartSection } from "@/components/QuickstartSection";
import { translations, type Lang } from "@/lib/i18n";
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

export interface AppProps {
  initialLang?: Lang;
}

export function App({ initialLang = "zh" }: AppProps) {
  const [lang] = useState<Lang>(initialLang);
  const [themeOverride, setThemeOverride] = useState<ThemeOverride>(null);
  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(false);
  const [themeHydrated, setThemeHydrated] = useState<boolean>(false);

  const t = translations[lang];

  useEffect(() => {
    document.documentElement.lang = t.meta.htmlLang;
    document.title = t.meta.title;
    const descMeta = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );
    if (descMeta) {
      descMeta.content = t.meta.description;
    }
  }, [t.meta.description, t.meta.htmlLang, t.meta.title]);

  useEffect(() => {
    const initialOverride = readStoredTheme();
    const initialSystemDark = getSystemPrefersDark();
    setThemeOverride(initialOverride);
    setSystemPrefersDark(initialSystemDark);
    setThemeHydrated(true);
    applyThemeToDom(initialOverride, initialSystemDark);
  }, []);

  useEffect(() => {
    if (!themeHydrated) return;
    applyThemeToDom(themeOverride, systemPrefersDark);
  }, [themeHydrated, themeOverride, systemPrefersDark]);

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

  function handleToggleTheme() {
    const currentOverride = themeHydrated ? themeOverride : readStoredTheme();
    const currentSystemDark = themeHydrated
      ? systemPrefersDark
      : getSystemPrefersDark();
    const nextOverride = computeNextOverride(currentOverride, currentSystemDark);
    setThemeOverride(nextOverride);
    setSystemPrefersDark(currentSystemDark);
    setThemeHydrated(true);
    persistThemeOverride(nextOverride);
    applyThemeToDom(nextOverride, currentSystemDark);
  }

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <a
        href="#main-content"
        className="visually-hidden fixed left-4 top-4 z-50 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-brand-foreground shadow-md"
      >
        {t.skipLink}
      </a>

      <Navbar t={t} lang={lang} onToggleTheme={handleToggleTheme} />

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
