"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { CategoryCard } from "@/components/category-card";
import { CategoryQuickLookDialog } from "@/components/category-quick-look-dialog";
import { categories } from "@/lib/site-data";

export function RelatedCategoriesCarousel({
  excludeSlug,
}: {
  excludeSlug: string;
}) {
  const current = categories.find((c) => c.slug === excludeSlug);
  const others = categories.filter((c) => c.slug !== excludeSlug);

  const ranked = current
    ? [...others].sort((a, b) => {
        const overlapA = a.tags.filter((t) => current.tags.includes(t)).length;
        const overlapB = b.tags.filter((t) => current.tags.includes(t)).length;
        return overlapB - overlapA;
      })
    : others;

  return (
    <Carousel opts={{ align: "start" }} className="px-10">
      <CarouselContent>
        {ranked.map((cat) => (
          <CarouselItem key={cat.slug} className="sm:basis-1/2 lg:basis-1/3">
            <CategoryCard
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
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
