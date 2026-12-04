import {
  useEffect,
  useId,
  useRef,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

export interface TabItem<T extends string> {
  id: T;
  label: string;
  content: ReactNode;
}

interface TabsProps<T extends string> {
  items: readonly TabItem<T>[];
  activeId: T;
  onChange: (id: T) => void;
  ariaLabel: string;
  className?: string;
}

export function Tabs<T extends string>({
  items,
  activeId,
  onChange,
  ariaLabel,
  className,
}: TabsProps<T>) {
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const panelRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const cleanups: Array<() => void> = [];

    items.forEach((item, index) => {
      const panel = panelRefs.current[index];
      if (!panel) return;
      if (item.id === activeId) {
        panel.removeAttribute("hidden");
      } else {
        panel.setAttribute("hidden", "until-found");
      }
      const handleBeforeMatch = () => {
        onChange(item.id);
      };
      panel.addEventListener("beforematch", handleBeforeMatch);
      cleanups.push(() =>
        panel.removeEventListener("beforematch", handleBeforeMatch),
      );
    });

    return () => {
      for (const cleanup of cleanups) {
        cleanup();
      }
    };
  }, [activeId, items, onChange]);

  function selectAndFocus(index: number) {
    const target = items[index];
    if (!target) return;
    onChange(target.id);
    const btn = tabRefs.current[index];
    if (btn) {
      btn.focus();
      btn.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = items.length;
    if (count === 0) return;

    if (e.key === "ArrowRight") {
      e.preventDefault();
      selectAndFocus((index + 1) % count);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectAndFocus((index - 1 + count) % count);
    } else if (e.key === "Home") {
      e.preventDefault();
      selectAndFocus(0);
    } else if (e.key === "End") {
      e.preventDefault();
      selectAndFocus(count - 1);
    }
  }

  return (
    <div className={cn("w-full", className)}>
      <div
        role="tablist"
        aria-label={ariaLabel}
        className="flex flex-nowrap items-center gap-1 overflow-x-auto border-b border-border pb-px"
      >
        {items.map((item, index) => {
          const isSelected = item.id === activeId;
          const tabId = `${baseId}-tab-${item.id}`;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => selectAndFocus(index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={cn(
                "shrink-0 cursor-pointer whitespace-nowrap px-4 py-3 text-sm font-medium transition-colors",
                isSelected
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="grid">
        {items.map((item, index) => {
          const isSelected = item.id === activeId;
          const tabId = `${baseId}-tab-${item.id}`;
          return (
            <div
              key={item.id}
              ref={(el) => {
                panelRefs.current[index] = el;
              }}
              role="tabpanel"
              aria-labelledby={tabId}
              hidden={!isSelected}
              tabIndex={isSelected ? 0 : undefined}
              className="col-start-1 row-start-1 min-w-0"
            >
              <div className="pt-6">{item.content}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
