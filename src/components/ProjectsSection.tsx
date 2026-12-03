import { useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  Cpu,
  Database,
  ExternalLink,
  Layers,
} from "lucide-react";
import { REPO_LINKS } from "@/lib/data";
import type { ProjectCopy, Translations } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface ProjectsSectionProps {
  t: Translations;
}

function getProjectMeta(id: ProjectCopy["id"]) {
  switch (id) {
    case "backtest":
      return {
        icon: Layers,
        accentText: "text-brand",
        accentBg: "bg-brand/10 border-brand/25",
        topBar: "from-brand to-accent-violet",
        primaryUrl: REPO_LINKS.backtest,
        secondaryUrl: undefined,
      };
    case "alpha":
      return {
        icon: Cpu,
        accentText: "text-accent-rust",
        accentBg: "bg-accent-rust/10 border-accent-rust/25",
        topBar: "from-accent-rust to-brand",
        primaryUrl: REPO_LINKS.alpha,
        secondaryUrl: REPO_LINKS.alphaComparison,
      };
    case "msd":
      return {
        icon: Database,
        accentText: "text-accent-emerald",
        accentBg: "bg-accent-emerald/10 border-accent-emerald/25",
        topBar: "from-accent-emerald to-brand",
        primaryUrl: REPO_LINKS.msd,
        secondaryUrl: REPO_LINKS.msdReleases,
      };
  }
}

export function ProjectsSection({ t }: ProjectsSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function handleCopyInstall(id: string, cmd: string) {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 1800);
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <section id="projects" className="border-b border-border/70 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-brand">
            {t.projects.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t.projects.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            {t.projects.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {t.projects.items.map((project) => {
            const meta = getProjectMeta(project.id);
            const Icon = meta.icon;
            const isCopied = copiedId === project.id;

            return (
              <article
                key={project.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface-elevated shadow-xs transition-shadow hover:shadow-md"
              >
                <div>
                  <div
                    aria-hidden="true"
                    className={cn("h-1.5 w-full bg-gradient-to-r", meta.topBar)}
                  />
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={cn(
                          "inline-flex h-11 w-11 items-center justify-center rounded-xl border",
                          meta.accentBg,
                        )}
                      >
                        <Icon
                          className={cn("h-5 w-5", meta.accentText)}
                          aria-hidden="true"
                        />
                      </div>
                      <div className="flex flex-wrap justify-end gap-1.5">
                        <span className="rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-xs font-medium text-foreground">
                          {project.version}
                        </span>
                        <span className="rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-xs text-muted-foreground">
                          {project.license}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-4 font-mono text-2xl font-bold text-foreground">
                      {project.name}
                    </h3>
                    <p className={cn("mt-1 text-sm font-semibold", meta.accentText)}>
                      {project.role}
                    </p>
                    <p className="mt-1 font-mono text-xs text-muted-foreground">
                      {project.stack}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {project.tagline}
                    </p>

                    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-foreground/90">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className={cn(
                              "mt-0.5 h-4 w-4 shrink-0",
                              meta.accentText,
                            )}
                            aria-hidden="true"
                          />
                          <span className="text-[13px] leading-snug text-muted-foreground">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="border-t border-border bg-surface/50 p-5">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {t.projects.installLabel}
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-2 rounded-lg border border-code-border bg-code-bg px-3 py-2">
                    <code className="truncate font-mono text-xs text-code-fg">
                      {project.installCmd}
                    </code>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyInstall(project.id, project.installCmd)
                      }
                      aria-label={`${t.copy.idle} ${project.installCmd}`}
                      className="inline-flex h-7 shrink-0 cursor-pointer items-center gap-1 rounded border border-border bg-surface-elevated px-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
                    >
                      {isCopied ? (
                        <Check
                          className="h-3.5 w-3.5 text-accent-emerald"
                          aria-hidden="true"
                        />
                      ) : (
                        <Copy
                          className="h-3.5 w-3.5 text-muted-foreground"
                          aria-hidden="true"
                        />
                      )}
                      <span>{isCopied ? t.copy.copied : t.copy.idle}</span>
                    </button>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <a
                      href={meta.primaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-foreground px-3.5 py-2 text-xs font-semibold text-background transition-opacity hover:opacity-90"
                    >
                      <span>{project.primaryLinkLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    {meta.secondaryUrl && project.secondaryLinkLabel ? (
                      <a
                        href={meta.secondaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg border border-border bg-surface-elevated px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
                      >
                        <span>{project.secondaryLinkLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
