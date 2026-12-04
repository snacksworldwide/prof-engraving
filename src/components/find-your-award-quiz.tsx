"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CategoryCard } from "@/components/category-card";
import { CategoryQuickLookDialog } from "@/components/category-quick-look-dialog";
import Link from "next/link";
import {
  categories,
  categoryTags,
  type CategoryTagSlug,
} from "@/lib/site-data";

type Recipient = "individual" | "group" | "bulk";
type Quantity = "few" | "small" | "large";

// Keep in sync with `categories` / `categoryTags` in site-data.ts.
const RECOMMENDATIONS: Record<CategoryTagSlug, string[]> = {
  sports: ["trophies", "medals", "ribbons"],
  "school-youth": ["medals", "ribbons", "trophies"],
  corporate: ["plaques", "crystal-and-fine-awards", "clocks", "pens", "desk-sets"],
  "pageant-celebration": ["tiaras", "crystal-and-fine-awards"],
  "weddings-milestones": ["gifts", "clocks", "crystal-and-fine-awards", "plaques"],
  "everyday-gifts": ["gifts", "pens", "desk-sets"],
  prestige: ["crystal-and-fine-awards", "plaques"],
};

const RECIPIENT_OPTIONS: { value: Recipient; label: string }[] = [
  { value: "individual", label: "An individual" },
  { value: "group", label: "A team or group" },
  { value: "bulk", label: "Everyone gets one (bulk)" },
];

const QUANTITY_OPTIONS: { value: Quantity; label: string }[] = [
  { value: "few", label: "Just one or two" },
  { value: "small", label: "A small group (up to ~25)" },
  { value: "large", label: "A large event or league (25+)" },
];

function getRecommendation(
  occasion: CategoryTagSlug,
  recipient: Recipient,
  quantity: Quantity,
) {
  const list = [...RECOMMENDATIONS[occasion]];
  const isBulk = recipient === "bulk" || quantity === "large";

  if (isBulk) {
    const promote = list.find((slug) => slug === "medals" || slug === "ribbons");
    if (promote) {
      list.splice(list.indexOf(promote), 1);
      list.unshift(promote);
    }
  }

  const best = categories.find((c) => c.slug === list[0]);
  const also = list[1] ? categories.find((c) => c.slug === list[1]) : undefined;
  return { best, also };
}

function OptionButton({
  selected,
  onClick,
  children,
}: {
  selected?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        "rounded-lg border px-4 py-3 text-left text-sm font-medium transition-colors",
        selected
          ? "border-accent bg-accent/10 text-primary"
          : "border-border bg-background text-primary hover:border-accent/50",
      )}
    >
      {children}
    </button>
  );
}

export function FindYourAwardQuiz() {
  const [step, setStep] = useState(0);
  const [occasion, setOccasion] = useState<CategoryTagSlug | null>(null);
  const [recipient, setRecipient] = useState<Recipient | null>(null);
  const [quantity, setQuantity] = useState<Quantity | null>(null);

  const result = useMemo(() => {
    if (!occasion || !recipient || !quantity) return null;
    return getRecommendation(occasion, recipient, quantity);
  }, [occasion, recipient, quantity]);

  function reset() {
    setStep(0);
    setOccasion(null);
    setRecipient(null);
    setQuantity(null);
  }

  return (
    <div className="rounded-2xl border border-accent/30 bg-secondary/30 p-6 sm:p-10">
      <div className="mb-6 flex flex-col items-center gap-2 text-center">
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wide text-accent">
          <Sparkles className="h-4 w-4" />
          Find Your Award
        </span>
        <h2 className="font-heading text-2xl font-bold text-primary sm:text-3xl">
          Answer three quick questions
        </h2>
        <p className="max-w-md text-sm text-muted-foreground">
          We&rsquo;ll point you to the right category &mdash; no pricing or
          account needed.
        </p>
      </div>

      <div className="mb-6 flex items-center justify-center gap-1.5">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={cn(
              "h-1.5 w-8 rounded-full transition-colors",
              i <= step ? "bg-accent" : "bg-border",
            )}
          />
        ))}
      </div>

      {step > 0 && step < 3 && (
        <button
          type="button"
          onClick={() => setStep((s) => s - 1)}
          className="mb-4 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back
        </button>
      )}

      {step === 0 && (
        <div>
          <h3 className="mb-4 font-heading text-lg font-bold text-primary">
            What&rsquo;s the occasion?
          </h3>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {categoryTags.map((tag) => (
              <OptionButton
                key={tag.slug}
                selected={occasion === tag.slug}
                onClick={() => {
                  setOccasion(tag.slug);
                  setStep(1);
                }}
              >
                {tag.label}
              </OptionButton>
            ))}
          </div>
        </div>
      )}

      {step === 1 && (
        <div>
          <h3 className="mb-4 font-heading text-lg font-bold text-primary">
            Who&rsquo;s it for?
          </h3>
          <div className="grid gap-2.5 sm:grid-cols-3">
            {RECIPIENT_OPTIONS.map((opt) => (
              <OptionButton
                key={opt.value}
                selected={recipient === opt.value}
                onClick={() => {
                  setRecipient(opt.value);
                  setStep(2);
                }}
              >
                {opt.label}
              </OptionButton>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <h3 className="mb-4 font-heading text-lg font-bold text-primary">
            How many do you need?
          </h3>
          <div className="grid gap-2.5 sm:grid-cols-3">
            {QUANTITY_OPTIONS.map((opt) => (
              <OptionButton
                key={opt.value}
                selected={quantity === opt.value}
                onClick={() => {
                  setQuantity(opt.value);
                  setStep(3);
                }}
              >
                {opt.label}
              </OptionButton>
            ))}
          </div>
        </div>
      )}

      {step === 3 && result?.best && (
        <div>
          <h3 className="mb-4 text-center font-heading text-lg font-bold text-primary">
            Here&rsquo;s what we&rsquo;d recommend
          </h3>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-accent">
                Best Match
              </p>
              <CategoryCard
                category={result.best}
                highlighted
                footer={<CategoryQuickLookDialog category={result.best} />}
              />
            </div>
            {result.also && (
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Also Consider
                </p>
                <CategoryCard
                  category={result.also}
                  footer={<CategoryQuickLookDialog category={result.also} />}
                />
              </div>
            )}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <Button variant="ghost" onClick={reset}>
              Start Over
            </Button>
            <Link
              href="/showroom"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent/80"
            >
              Not sure? Browse everything
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
