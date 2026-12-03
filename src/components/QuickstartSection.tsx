import { useState } from "react";
import { CodeBlock } from "@/components/CodeBlock";
import { Tabs, type TabItem } from "@/components/Tabs";
import { CODE_SNIPPETS } from "@/lib/data";
import type { Translations } from "@/lib/i18n";

interface QuickstartSectionProps {
  t: Translations;
}

type QuickstartTabId = "ai" | "backtest" | "alpha" | "msd";

export function QuickstartSection({ t }: QuickstartSectionProps) {
  const [activeTab, setActiveTab] = useState<QuickstartTabId>("ai");

  const items: TabItem<QuickstartTabId>[] = [
    {
      id: "ai",
      label: t.quickstart.tabs.ai.label,
      content: (
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            {t.quickstart.tabs.ai.description}
          </p>
          <CodeBlock
            filename={CODE_SNIPPETS.aiSkill.filename}
            language={CODE_SNIPPETS.aiSkill.language}
            code={CODE_SNIPPETS.aiSkill.code}
            copyLabel={t.copy.idle}
            copiedLabel={t.copy.copied}
            announcedLabel={t.copy.announced}
          />
        </div>
      ),
    },
    {
      id: "backtest",
      label: t.quickstart.tabs.backtest.label,
      content: (
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            {t.quickstart.tabs.backtest.description}
          </p>
          <CodeBlock
            filename={CODE_SNIPPETS.backtestDual.filename}
            language={CODE_SNIPPETS.backtestDual.language}
            code={CODE_SNIPPETS.backtestDual.code}
            copyLabel={t.copy.idle}
            copiedLabel={t.copy.copied}
            announcedLabel={t.copy.announced}
          />
        </div>
      ),
    },
    {
      id: "alpha",
      label: t.quickstart.tabs.alpha.label,
      content: (
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            {t.quickstart.tabs.alpha.description}
          </p>
          <CodeBlock
            filename={CODE_SNIPPETS.alphaLib.filename}
            language={CODE_SNIPPETS.alphaLib.language}
            code={CODE_SNIPPETS.alphaLib.code}
            copyLabel={t.copy.idle}
            copiedLabel={t.copy.copied}
            announcedLabel={t.copy.announced}
          />
        </div>
      ),
    },
    {
      id: "msd",
      label: t.quickstart.tabs.msd.label,
      content: (
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            {t.quickstart.tabs.msd.description}
          </p>
          <CodeBlock
            filename={CODE_SNIPPETS.msdDb.filename}
            language={CODE_SNIPPETS.msdDb.language}
            code={CODE_SNIPPETS.msdDb.code}
            copyLabel={t.copy.idle}
            copiedLabel={t.copy.copied}
            announcedLabel={t.copy.announced}
          />
        </div>
      ),
    },
  ];

  return (
    <section
      id="quickstart"
      className="border-b border-border/70 bg-surface/45 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand">
            {t.quickstart.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t.quickstart.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            {t.quickstart.subtitle}
          </p>
        </div>

        <Tabs
          className="mt-8"
          items={items}
          activeId={activeTab}
          onChange={setActiveTab}
          ariaLabel={t.quickstart.tabsAriaLabel}
        />
      </div>
    </section>
  );
}
