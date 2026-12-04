import { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { GitHubIcon, Logo } from "@/components/Logo";
import { REPO_LINKS } from "@/lib/data";
import { saveLang, type Lang, type Translations } from "@/lib/i18n";

interface NavbarProps {
  t: Translations;
  lang: Lang;
  onToggleTheme: () => void;
}

export function Navbar({ t, lang, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: "#architecture", label: t.nav.architecture },
    { href: "#projects", label: t.nav.projects },
    { href: "#ai-first", label: t.nav.aiFirst },
    { href: "#benchmarks", label: t.nav.benchmarks },
    { href: "#quickstart", label: t.nav.quickstart },
  ];

  const nextLang: Lang = lang === "zh" ? "en" : "zh";
  const alternateHref = nextLang === "en" ? "/en/" : "/";
  const alternateHrefLang = nextLang === "en" ? "en" : "zh-CN";

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="inline-flex shrink-0 items-center gap-2.5 text-base font-semibold tracking-tight text-foreground"
        >
          <Logo className="h-8 w-8 shrink-0" />
          <span className="font-mono text-lg font-bold tracking-tight">
            msd-rs
          </span>
        </a>

        <nav
          aria-label={t.nav.ariaLabel}
          className="hidden items-center gap-1 md:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5">
          <a
            href={alternateHref}
            hrefLang={alternateHrefLang}
            lang={alternateHrefLang}
            onClick={() => saveLang(nextLang)}
            aria-label={t.nav.langToggleAria}
            className="inline-flex min-h-[36px] min-w-[44px] items-center justify-center rounded-lg border border-border bg-surface/60 px-2.5 text-xs font-semibold tracking-wide text-foreground transition-colors hover:bg-muted"
          >
            {t.nav.langToggleLabel}
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface/60 text-foreground transition-colors hover:bg-muted"
          >
            <Sun
              className="hidden h-4 w-4 text-accent-rust dark:block"
              aria-hidden="true"
            />
            <Moon
              className="block h-4 w-4 text-brand dark:hidden"
              aria-hidden="true"
            />
            <span className="visually-hidden hidden dark:inline">
              {t.nav.themeToLightAria}
            </span>
            <span className="visually-hidden inline dark:hidden">
              {t.nav.themeToDarkAria}
            </span>
          </button>

          <a
            href={REPO_LINKS.org}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.nav.githubAria}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface/60 text-foreground transition-colors hover:bg-muted"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={menuOpen ? t.nav.menuCloseAria : t.nav.menuOpenAria}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface/60 text-foreground transition-colors hover:bg-muted md:hidden"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-nav-panel"
          aria-label={t.nav.ariaLabel}
          className="border-t border-border bg-background px-4 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
