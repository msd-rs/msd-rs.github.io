import { useState } from "react";
import { ArrowRight, Check, Copy, Sparkles, Terminal } from "lucide-react";
import { GitHubIcon } from "@/components/Logo";
import { REPO_LINKS } from "@/lib/data";
import type { Translations } from "@/lib/i18n";

interface HeroProps {
  t: Translations;
}

const SKILL_COMMAND = "npx skills add msd-rs/msd-backtest";

export function Hero({ t }: HeroProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopySkill() {
    try {
      await navigator.clipboard.writeText(SKILL_COMMAND);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border/70 pb-16 pt-14 sm:pb-24 sm:pt-20"
    >
      {/* Subtle architectural grid & ambient radial gradient */}
      <div
        aria-hidden="true"
        className="quant-grid-bg pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-brand/12 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated/90 px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-xs">
            <Sparkles className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
            <span>{t.hero.eyebrow}</span>
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.12]">
            <span className="block">{t.hero.titleLine1}</span>
            <span className="mt-1 block bg-gradient-to-r from-brand via-accent-emerald to-brand bg-clip-text text-transparent">
              {t.hero.titleLine2}
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t.hero.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#quickstart"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-brand px-6 py-2.5 text-sm font-semibold text-brand-foreground shadow-sm transition-opacity hover:opacity-90"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={REPO_LINKS.org}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-border bg-surface-elevated px-6 py-2.5 text-sm font-semibold text-foreground shadow-xs transition-colors hover:bg-muted"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>{t.hero.ctaSecondary}</span>
            </a>
          </div>

          {/* Copyable AI Skill command bar */}
          <div className="mx-auto mt-7 inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-xl border border-code-border bg-code-bg px-3.5 py-2 shadow-xs">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <Terminal className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              <span>{t.hero.skillLabel}:</span>
            </span>
            <code className="font-mono text-xs font-medium text-code-fg sm:text-sm">
              {SKILL_COMMAND}
            </code>
            <button
              type="button"
              onClick={handleCopySkill}
              aria-label={t.hero.copySkillAria}
              className="inline-flex min-h-[28px] cursor-pointer items-center gap-1 rounded-md border border-border bg-surface-elevated px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-muted"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-accent-emerald" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
              )}
              <span>{copied ? t.copy.copied : t.copy.idle}</span>
            </button>
            <span className="visually-hidden" aria-live="polite">
              {copied ? t.copy.announced : ""}
            </span>
          </div>
        </div>

        {/* 4 Key Headline Metrics */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.hero.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-border bg-surface-elevated/95 p-5 shadow-xs transition-colors hover:border-brand/45"
            >
              <div className="font-mono text-2xl font-bold tracking-tight text-brand sm:text-3xl">
                {metric.value}
              </div>
              <div className="mt-1.5 text-sm font-semibold text-foreground">
                {metric.label}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
