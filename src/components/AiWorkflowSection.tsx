import { Bot, Terminal } from "lucide-react";
import type { Translations } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface AiWorkflowSectionProps {
  t: Translations;
}

export function AiWorkflowSection({ t }: AiWorkflowSectionProps) {
  return (
    <section
      id="ai-first"
      className="border-b border-border/70 bg-surface/45 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-accent-violet">
              <Bot className="h-4 w-4" aria-hidden="true" />
              <span>{t.aiWorkflow.eyebrow}</span>
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {t.aiWorkflow.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {t.aiWorkflow.subtitle}
            </p>

            <ol className="mt-8 space-y-5">
              {t.aiWorkflow.steps.map((step) => (
                <li
                  key={step.num}
                  className="flex items-start gap-4 rounded-xl border border-border bg-surface-elevated p-4 shadow-xs"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-violet/15 font-mono text-xs font-bold text-accent-violet">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-2xl border border-code-border bg-code-bg text-code-fg shadow-md">
              <div className="flex items-center justify-between border-b border-code-border bg-surface/70 px-4 py-3">
                <div className="flex items-center gap-2">
                  <Terminal
                    className="h-4 w-4 text-accent-violet"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs font-medium text-muted-foreground">
                    {t.aiWorkflow.terminalTitle}
                  </span>
                </div>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-border" />
                  <span className="h-2.5 w-2.5 rounded-full bg-border" />
                  <span className="h-2.5 w-2.5 rounded-full bg-brand/70" />
                </div>
              </div>

              <div className="space-y-3 p-5 font-mono text-xs leading-relaxed sm:text-[13px]">
                {t.aiWorkflow.terminalLines.map((line, index) => (
                  <div
                    key={index}
                    className={cn(
                      "flex items-start gap-2.5 break-words",
                      line.tone === "success" && "text-accent-emerald",
                      line.tone === "link" && "text-brand font-semibold",
                      line.tone === "info" && "text-accent-violet",
                      line.tone === "command" && "text-code-fg",
                    )}
                  >
                    {line.prompt ? (
                      <span
                        aria-hidden="true"
                        className="select-none font-bold text-muted-foreground"
                      >
                        {line.prompt}
                      </span>
                    ) : null}
                    <span className="min-w-0 flex-1">{line.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
