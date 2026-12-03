import { ArrowRight, Bot, Cpu, Database, Layers } from "lucide-react";
import type { ArchitectureLayerCopy, Translations } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface ArchitectureSectionProps {
  t: Translations;
}

function layerAccentStyles(accent: ArchitectureLayerCopy["accent"]) {
  switch (accent) {
    case "violet":
      return {
        border: "border-l-accent-violet",
        badge: "text-accent-violet bg-accent-violet/10 border-accent-violet/25",
        icon: Bot,
      };
    case "brand":
      return {
        border: "border-l-brand",
        badge: "text-brand bg-brand/10 border-brand/25",
        icon: Layers,
      };
    case "rust":
      return {
        border: "border-l-accent-rust",
        badge: "text-accent-rust bg-accent-rust/10 border-accent-rust/25",
        icon: Cpu,
      };
    case "emerald":
      return {
        border: "border-l-accent-emerald",
        badge: "text-accent-emerald bg-accent-emerald/10 border-accent-emerald/25",
        icon: Database,
      };
  }
}

export function ArchitectureSection({ t }: ArchitectureSectionProps) {
  return (
    <section
      id="architecture"
      className="border-b border-border/70 bg-surface/45 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand">
            {t.architecture.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t.architecture.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            {t.architecture.subtitle}
          </p>
        </div>

        {/* 4-Layer Architecture Stack */}
        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {t.architecture.layers.map((layer) => {
            const style = layerAccentStyles(layer.accent);
            const Icon = style.icon;
            return (
              <div
                key={layer.id}
                className={cn(
                  "flex flex-col justify-between rounded-2xl border border-border border-l-4 bg-surface-elevated p-6 shadow-xs",
                  style.border,
                )}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider",
                        style.badge,
                      )}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{layer.tag}</span>
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-foreground">
                    {layer.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">
                    {layer.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {layer.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {layer.chips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-foreground"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Compute-Ready Data Pipeline */}
        <div className="mt-8 rounded-2xl border border-border bg-surface-elevated p-6 shadow-xs">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              {t.architecture.pipelineTitle}
            </h3>
            <span className="font-mono text-xs text-brand">
              Disk → TableFrame → ndarray → mbt
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-4">
            {t.architecture.pipelineSteps.map((step, idx) => (
              <div key={step.label} className="relative flex items-stretch gap-3">
                <div className="flex-1 rounded-xl border border-border bg-surface/75 p-4">
                  <div className="font-mono text-xs font-bold text-brand">
                    0{idx + 1}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-foreground">
                    {step.label}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {step.detail}
                  </p>
                </div>
                {idx < t.architecture.pipelineSteps.length - 1 ? (
                  <div
                    aria-hidden="true"
                    className="hidden items-center justify-center text-muted-foreground md:flex"
                  >
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
