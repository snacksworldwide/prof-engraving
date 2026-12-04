import { cn } from "@/lib/utils";
import type { Category } from "@/lib/site-data";
import { categoryIcons } from "@/lib/category-icons";

export function CategoryCard({
  category,
  footer,
  highlighted = false,
  className,
}: {
  category: Category;
  footer?: React.ReactNode;
  highlighted?: boolean;
  className?: string;
}) {
  const Icon = categoryIcons[category.slug];

  return (
    <div
      className={cn(
        "flex h-full flex-col gap-3 rounded-xl bg-primary p-5 text-primary-foreground ring-1 transition-all",
        highlighted
          ? "ring-2 ring-accent shadow-lg shadow-accent/10"
          : "ring-accent/15 hover:ring-accent/50 hover:shadow-md",
        className,
      )}
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent/15 text-accent ring-1 ring-accent/40">
        {Icon ? <Icon className="h-5.5 w-5.5" /> : null}
      </span>
      <div className="flex-1">
        <h3 className="font-heading text-lg font-bold text-primary-foreground">
          {category.name}
        </h3>
        <p className="mt-1 text-sm text-primary-foreground/70">
          {category.short}
        </p>
      </div>
      {footer ? <div className="pt-1">{footer}</div> : null}
    </div>
  );
}
