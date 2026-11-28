import {
  ArrowRight,
  Crown,
  Lightbulb,
  Search,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface HowToUseProps {
  onTryExample?: (query: string) => void;
}

const STEPS = [
  {
    number: "01",
    icon: Search,
    title: "Describe what you want",
    description:
      "Write it in plain English: item, budget, and key features.",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "The AI does the hunting",
    description:
      "It searches multiple sources, compares options, and ranks them.",
  },
  {
    number: "03",
    icon: Crown,
    title: "Get the Best Choice",
    description:
      "See the top pick with the reason, then click 'View deal'.",
  },
] as const;

const TESTING_TIPS = [
  "Try a query with a budget, like 'phone under $300'.",
  "Open the AI summary to see the full breakdown.",
  "Click 'View deal' to open the original store.",
] as const;

const QUICK_EXAMPLES = [
  "Smartphone under 50000 PKR with great camera",
  "Best wireless headphones under $100",
] as const;

export function HowToUse({ onTryExample }: HowToUseProps) {
  const canTryExamples = typeof onTryExample === "function";

  return (
    <section
      aria-labelledby="how-to-use-heading"
      className="animate-fade-in-up space-y-6"
    >
      <div className="text-center">
        <h2
          id="how-to-use-heading"
          className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl"
        >
          How it works in 3 steps
        </h2>
        <p className="mt-1.5 text-sm text-muted-foreground">
          No signup needed. Just type and search.
        </p>
      </div>

      <ol className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {STEPS.map(({ number, icon: Icon, title, description }) => (
          <li
            key={number}
            className="relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-card transition-base hover:shadow-hover"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <span
                aria-hidden="true"
                className="select-none font-display text-3xl font-extrabold leading-none tracking-tight text-muted-foreground/20"
              >
                {number}
              </span>
            </div>

            <h3 className="mt-4 font-display text-base font-semibold text-foreground">
              {title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {description}
            </p>
          </li>
        ))}
      </ol>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <Lightbulb className="h-4 w-4" aria-hidden="true" />
            </div>
            <h3 className="font-display text-sm font-semibold text-foreground">
              Testing this app? Try this
            </h3>
          </div>

          <ul className="mt-3.5 space-y-2 text-sm text-muted-foreground">
            {TESTING_TIPS.map((tip) => (
              <li key={tip} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <h3 className="font-display text-sm font-semibold text-foreground">
            Quick examples
          </h3>

          <div className="mt-3.5 flex flex-col gap-2.5">
            {QUICK_EXAMPLES.map((example) => (
              <button
                key={example}
                type="button"
                disabled={!canTryExamples}
                onClick={() => onTryExample?.(example)}
                className={cn(
                  "group flex w-full items-center justify-between gap-3 rounded-xl border border-border bg-secondary/50 px-4 py-3 text-left text-sm font-medium text-foreground shadow-soft transition-base",
                  canTryExamples
                    ? "cursor-pointer hover:border-primary/40 hover:bg-card hover:shadow-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    : "cursor-not-allowed opacity-60",
                )}
              >
                <span className="min-w-0">{example}</span>
                {canTryExamples && (
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-primary transition-base group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="text-center text-xs text-muted-foreground">
        If a card says 'demo', live sources returned nothing and sample data is shown instead.
      </p>
    </section>
  );
}

export default HowToUse;
