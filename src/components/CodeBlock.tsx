import { useState, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  filename: string;
  language: "python" | "bash";
  code: string;
  copyLabel: string;
  copiedLabel: string;
  announcedLabel: string;
  className?: string;
}

const PYTHON_KEYWORDS = new Set([
  "import",
  "from",
  "class",
  "def",
  "return",
  "if",
  "not",
  "or",
  "and",
  "as",
  "in",
  "for",
  "while",
  "with",
]);

function highlightLine(line: string, language: "python" | "bash"): ReactNode {
  const trimmed = line.trimStart();
  if (trimmed.startsWith("#")) {
    return <span className="text-muted-foreground italic">{line}</span>;
  }

  if (language === "bash") {
    // Highlight leading command or flags lightly
    const parts = line.split(/(\s+)/);
    return parts.map((part, idx) => {
      if (part.startsWith("--") || (part.startsWith("-") && part.length <= 4)) {
        return (
          <span key={idx} className="text-accent-rust font-medium">
            {part}
          </span>
        );
      }
      if (
        idx === 0 &&
        ["npx", "uv", "pip", "python", "msd"].includes(part.trim())
      ) {
        return (
          <span key={idx} className="text-brand font-semibold">
            {part}
          </span>
        );
      }
      if (part.startsWith('"') || part.startsWith("'")) {
        return (
          <span key={idx} className="text-accent-emerald">
            {part}
          </span>
        );
      }
      return part;
    });
  }

  // Lightweight Python tokenizer: comments, strings, keywords
  const tokens: ReactNode[] = [];
  const regex = /(#.*$|"""[\s\S]*?"""|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    const key = `${match.index}-${token}`;
    if (token.startsWith("#")) {
      tokens.push(
        <span key={key} className="text-muted-foreground italic">
          {token}
        </span>,
      );
    } else if (token.startsWith('"') || token.startsWith("'")) {
      tokens.push(
        <span key={key} className="text-accent-emerald">
          {token}
        </span>,
      );
    } else if (PYTHON_KEYWORDS.has(token)) {
      tokens.push(
        <span key={key} className="text-accent-violet font-medium">
          {token}
        </span>,
      );
    } else if (token === "self" || token === "ctx") {
      tokens.push(
        <span key={key} className="text-accent-rust">
          {token}
        </span>,
      );
    } else {
      tokens.push(token);
    }
    lastIndex = match.index + token.length;
  }

  if (lastIndex < line.length) {
    tokens.push(line.slice(lastIndex));
  }
  return tokens.length > 0 ? tokens : line;
}

export function CodeBlock({
  filename,
  language,
  code,
  copyLabel,
  copiedLabel,
  announcedLabel,
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  }

  const lines = code.split("\n");

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-code-border bg-code-bg text-code-fg shadow-sm",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-code-border bg-surface/70 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden="true"
            className="inline-flex h-2.5 w-2.5 shrink-0 rounded-full bg-brand/75"
          />
          <span className="truncate font-mono text-xs text-muted-foreground">
            {filename}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="rounded-md border border-border bg-background/60 px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            {language}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[28px] items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:bg-muted"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-accent-emerald" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
            )}
            <span>{copied ? copiedLabel : copyLabel}</span>
          </button>
          <span className="visually-hidden" aria-live="polite">
            {copied ? announcedLabel : ""}
          </span>
        </div>
      </div>

      <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed">
        <code>
          {lines.map((line, i) => (
            <span key={i} className="block min-h-[1.45em]">
              {highlightLine(line, language)}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
