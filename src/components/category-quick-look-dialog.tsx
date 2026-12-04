"use client";

import Link from "next/link";
import { CheckCircle2, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { business, categoryTags, type Category } from "@/lib/site-data";
import { categoryIcons } from "@/lib/category-icons";

export function CategoryQuickLookDialog({
  category,
  trigger,
}: {
  category: Category;
  trigger?: React.ReactNode;
}) {
  const Icon = categoryIcons[category.slug];
  const tagLabels = category.tags
    .map((slug) => categoryTags.find((t) => t.slug === slug)?.label)
    .filter(Boolean);

  return (
    <Dialog>
      <DialogTrigger asChild>
        {trigger ?? (
          <Button variant="secondary" size="sm" className="w-full">
            Quick Look
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-accent">
              {Icon ? <Icon className="h-5 w-5" /> : null}
            </span>
            <DialogTitle className="text-xl">{category.name}</DialogTitle>
          </div>
          <DialogDescription>{category.description}</DialogDescription>
        </DialogHeader>

        {tagLabels.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {tagLabels.map((label) => (
              <Badge key={label} variant="outline">
                {label}
              </Badge>
            ))}
          </div>
        )}

        <ul className="space-y-2">
          {category.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span className="text-muted-foreground">{h}</span>
            </li>
          ))}
        </ul>

        <DialogFooter>
          <Button asChild variant="secondary">
            <a href={business.phoneHref}>
              <Phone className="h-4 w-4" />
              Call for Prices
            </a>
          </Button>
          <Button asChild>
            <Link href={`/catalog/${category.slug}`}>View full details</Link>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
