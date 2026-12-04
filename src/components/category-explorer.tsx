"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { badgeVariants } from "@/components/ui/badge";
import { CategoryCard } from "@/components/category-card";
import { CategoryQuickLookDialog } from "@/components/category-quick-look-dialog";
import { categories, categoryTags, type CategoryTagSlug } from "@/lib/site-data";

type FilterValue = CategoryTagSlug | "all";

export function CategoryExplorer({
  variant = "full",
}: {
  variant?: "compact" | "full";
}) {
  const [activeTag, setActiveTag] = useState<FilterValue>("all");

  const filtered =
    activeTag === "all"
      ? categories
      : categories.filter((c) => c.tags.includes(activeTag));
  const visible = variant === "compact" ? filtered.slice(0, 6) : filtered;

  const filters: { value: FilterValue; label: string }[] = [
    { value: "all", label: "All" },
    ...categoryTags.map((t) => ({ value: t.slug, label: t.label })),
  ];

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const active = activeTag === f.value;
          return (
            <button
              key={f.value}
              type="button"
              aria-pressed={active}
              onClick={() => setActiveTag(f.value)}
              className={cn(
                badgeVariants({ variant: active ? "default" : "outline" }),
                "h-7 cursor-pointer px-3 text-sm",
              )}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <div
        key={activeTag}
        className="mt-6 grid animate-in fade-in-0 slide-in-from-bottom-2 gap-5 duration-300 sm:grid-cols-2 lg:grid-cols-3"
      >
        {visible.map((cat) => (
          <CategoryCard
            key={cat.slug}
            category={cat}
            footer={
              <div className="space-y-2">
                <CategoryQuickLookDialog category={cat} />
                <Link
                  href={`/catalog/${cat.slug}`}
                  className="flex items-center justify-center gap-1.5 text-sm font-medium text-accent hover:text-accent/80"
                >
                  View full details
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            }
          />
        ))}
      </div>

      {visible.length === 0 && (
        <p className="mt-6 text-sm text-muted-foreground">
          No categories match that filter yet — call us, we probably still
          make it.
        </p>
      )}

      {variant === "compact" && (
        <div className="mt-8 text-center">
          <Link
            href="/showroom"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent/80"
          >
            Browse the full showroom
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}
    </div>
  );
}
