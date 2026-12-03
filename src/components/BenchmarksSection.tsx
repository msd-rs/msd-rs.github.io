import { useState } from "react";
import { Gauge } from "lucide-react";
import { Tabs, type TabItem } from "@/components/Tabs";
import {
  ALPHA_101_BENCHMARKS,
  BACKTEST_BENCHMARKS,
  MSD_BENCHMARKS,
} from "@/lib/data";
import type { Translations } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface BenchmarksSectionProps {
  t: Translations;
}

type BenchmarkTabId = "alpha" | "msd" | "backtest";

export function BenchmarksSection({ t }: BenchmarksSectionProps) {
  const [activeTab, setActiveTab] = useState<BenchmarkTabId>("alpha");

  const alphaPanel = (
    <div className="space-y-6">
      <div className="rounded-2xl border border-border bg-surface-elevated p-6 shadow-xs">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h3 className="text-xl font-bold text-foreground">
              {t.benchmarks.alpha.headline}
            </h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              {t.benchmarks.alpha.description}
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-accent-rust/30 bg-accent-rust/10 px-3 py-1.5 font-mono text-sm font-bold text-accent-rust">
            <Gauge className="h-4 w-4" aria-hidden="true" />
            <span>729×</span>
          </span>
        </div>

        {/* Visual comparison bars */}
        <div className="mt-6 space-y-3" aria-hidden="true">
          <div className="text-xs font-medium text-muted-foreground">
            {t.benchmarks.alpha.barCaption}
          </div>
          {ALPHA_101_BENCHMARKS.map((row) => (
            <div key={row.id} className="grid grid-cols-12 items-center gap-3">
              <div className="col-span-4 truncate font-mono text-xs font-medium text-foreground sm:col-span-3">
                {row.implementation}
              </div>
              <div className="col-span-5 h-3 overflow-hidden rounded-full bg-surface sm:col-span-6">
                <div
                  className={cn(
                    "h-full rounded-full transition-all",
                    row.highlight ? "bg-accent-rust" : "bg-muted-foreground/35",
                  )}
                  style={{ width: `${row.barPercent}%` }}
                />
              </div>
              <div
                className={cn(
                  "col-span-3 text-right font-mono text-xs",
                  row.highlight
                    ? "font-bold text-accent-rust"
                    : "text-muted-foreground",
                )}
              >
                {row.total}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-xl border border-border bg-surface/70 px-4 py-3 font-mono text-xs text-foreground">
          {t.benchmarks.alpha.gtjaCallout}
        </div>
      </div>

      {/* Semantic comparison table */}
      <div className="overflow-x-auto rounded-2xl border border-border bg-surface-elevated shadow-xs">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="border-b border-border bg-surface/50 px-5 py-3 text-left text-xs font-medium text-muted-foreground">
            {t.benchmarks.alpha.caption}
          </caption>
          <thead>
            <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
              <th scope="col" className="px-5 py-3 font-semibold">
                {t.benchmarks.alpha.headers.impl}
              </th>
              <th scope="col" className="px-5 py-3 font-semibold">
                {t.benchmarks.alpha.headers.factors}
              </th>
              <th scope="col" className="px-5 py-3 font-semibold">
                {t.benchmarks.alpha.headers.load}
              </th>
              <th scope="col" className="px-5 py-3 font-semibold">
                {t.benchmarks.alpha.headers.compute}
              </th>
              <th scope="col" className="px-5 py-3 font-semibold">
                {t.benchmarks.alpha.headers.total}
              </th>
              <th scope="col" className="px-5 py-3 font-semibold">
                {t.benchmarks.alpha.headers.speedup}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border font-mono text-xs sm:text-sm">
            {ALPHA_101_BENCHMARKS.map((row) => (
              <tr
                key={row.id}
                className={cn(row.highlight && "bg-accent-rust/8 font-semibold")}
              >
                <th scope="row" className="px-5 py-3.5 text-foreground">
                  {row.implementation}
                </th>
                <td className="px-5 py-3.5 text-muted-foreground">
                  {row.factorsSupported}
                </td>
                <td className="px-5 py-3.5 text-muted-foreground">
                  {row.dataLoad}
                </td>
                <td className="px-5 py-3.5 text-muted-foreground">
                  {row.compute}
                </td>
                <td className="px-5 py-3.5 text-foreground">{row.total}</td>
                <td
                  className={cn(
                    "px-5 py-3.5",
                    row.highlight ? "text-accent-rust" : "text-muted-foreground",
                  )}
                >
                  {row.speedup}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-muted-foreground">{t.benchmarks.alpha.footnote}</p>
    </div>
  );

  const msdPanel = (
    <div className="space-y-6">
      <div className="rounded-2xl border border-border bg-surface-elevated p-6 shadow-xs">
        <h3 className="text-xl font-bold text-foreground">
          {t.benchmarks.msd.headline}
        </h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          {t.benchmarks.msd.description}
        </p>

        {/* Throughput bars */}
        <div className="mt-6 space-y-4" aria-hidden="true">
          <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-accent-emerald" />
              <span>{t.benchmarks.msd.barLegendMsd}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-muted-foreground/40" />
              <span>{t.benchmarks.msd.barLegendTsdb}</span>
            </span>
          </div>

          {MSD_BENCHMARKS.map((row) => (
            <div key={row.id} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-foreground">
                  {t.benchmarks.msd.operations[row.operationKey]}
                </span>
                <span className="font-mono font-bold text-accent-emerald">
                  {row.msdSpeed}
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-surface">
                <div
                  className="h-full rounded-full bg-accent-emerald"
                  style={{ width: `${row.msdBarPercent}%` }}
                />
              </div>
              {row.tsdbBarPercent !== null ? (
                <div className="flex items-center gap-2">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface">
                    <div
                      className="h-full rounded-full bg-muted-foreground/45"
                      style={{ width: `${row.tsdbBarPercent}%` }}
                    />
                  </div>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {row.id === "query-all" ? row.tsdbPython : row.tsdbNative}
                  </span>
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border bg-surface-elevated shadow-xs">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="border-b border-border bg-surface/50 px-5 py-3 text-left text-xs font-medium text-muted-foreground">
            {t.benchmarks.msd.caption}
          </caption>
          <thead>
            <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
              <th scope="col" className="px-5 py-3 font-semibold">
                {t.benchmarks.msd.headers.operation}
              </th>
              <th scope="col" className="px-5 py-3 font-semibold">
                {t.benchmarks.msd.headers.msd}
              </th>
              <th scope="col" className="px-5 py-3 font-semibold">
                {t.benchmarks.msd.headers.tsdbNative}
              </th>
              <th scope="col" className="px-5 py-3 font-semibold">
                {t.benchmarks.msd.headers.tsdbPython}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border text-xs sm:text-sm">
            {MSD_BENCHMARKS.map((row) => (
              <tr key={row.id}>
                <th scope="row" className="px-5 py-3.5 font-medium text-foreground">
                  {t.benchmarks.msd.operations[row.operationKey]}
                </th>
                <td className="px-5 py-3.5 font-mono font-semibold text-accent-emerald">
                  {row.msdSpeed}
                </td>
                <td className="px-5 py-3.5 font-mono text-muted-foreground">
                  {row.tsdbNative}
                </td>
                <td className="px-5 py-3.5 font-mono text-muted-foreground">
                  {row.tsdbPython}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-muted-foreground">{t.benchmarks.msd.footnote}</p>
    </div>
  );

  const backtestPanel = (
    <div className="space-y-6">
      <div className="rounded-2xl border border-border bg-surface-elevated p-6 shadow-xs">
        <h3 className="text-xl font-bold text-foreground">
          {t.benchmarks.backtest.headline}
        </h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
          {t.benchmarks.backtest.description}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {BACKTEST_BENCHMARKS.map((row) => {
            const copy = t.benchmarks.backtest.scenarios[row.scenarioKey];
            return (
              <div
                key={row.id}
                className="flex flex-col justify-between rounded-xl border border-border bg-surface/65 p-4"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-2xl font-bold text-brand">
                      {row.duration}
                    </span>
                    <span className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                      {row.poolSize}
                    </span>
                  </div>
                  <h4 className="mt-2.5 text-sm font-semibold text-foreground">
                    {copy.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {copy.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border bg-surface-elevated shadow-xs">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="border-b border-border bg-surface/50 px-5 py-3 text-left text-xs font-medium text-muted-foreground">
            {t.benchmarks.backtest.caption}
          </caption>
          <thead>
            <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
              <th scope="col" className="px-5 py-3 font-semibold">
                {t.benchmarks.backtest.headers.strategy}
              </th>
              <th scope="col" className="px-5 py-3 font-semibold">
                {t.benchmarks.backtest.headers.universe}
              </th>
              <th scope="col" className="px-5 py-3 font-semibold">
                {t.benchmarks.backtest.headers.elapsed}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border text-xs sm:text-sm">
            {BACKTEST_BENCHMARKS.map((row) => {
              const copy = t.benchmarks.backtest.scenarios[row.scenarioKey];
              return (
                <tr key={row.id}>
                  <th scope="row" className="px-5 py-3.5 font-medium text-foreground">
                    {copy.title}
                  </th>
                  <td className="px-5 py-3.5 font-mono text-muted-foreground">
                    {row.poolSize}
                  </td>
                  <td className="px-5 py-3.5 font-mono font-bold text-brand">
                    {row.duration}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-muted-foreground">{t.benchmarks.backtest.footnote}</p>
    </div>
  );

  const items: TabItem<BenchmarkTabId>[] = [
    { id: "alpha", label: t.benchmarks.tabs.alpha, content: alphaPanel },
    { id: "msd", label: t.benchmarks.tabs.msd, content: msdPanel },
    { id: "backtest", label: t.benchmarks.tabs.backtest, content: backtestPanel },
  ];

  return (
    <section id="benchmarks" className="border-b border-border/70 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand">
            {t.benchmarks.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t.benchmarks.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            {t.benchmarks.subtitle}
          </p>
        </div>

        <Tabs
          className="mt-8"
          items={items}
          activeId={activeTab}
          onChange={setActiveTab}
          ariaLabel={t.benchmarks.tabsAriaLabel}
        />
      </div>
    </section>
  );
}
