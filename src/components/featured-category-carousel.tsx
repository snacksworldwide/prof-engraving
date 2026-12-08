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
import { categories } from "@/lib/site-data";

const FEATURED_ORDER = [
  "crystal-and-fine-awards",
  "plaques",
  "trophies",
  "medals",
];

const ordered = [
  ...FEATURED_ORDER.map((slug) => categories.find((c) => c.slug === slug)!),
  ...categories.filter((c) => !FEATURED_ORDER.includes(c.slug)),
];

export function FeaturedCategoryCarousel() {
  return (
    <Carousel opts={{ align: "start", loop: true }} className="px-10">
      <CarouselContent>
        {ordered.map((cat) => (
          <CarouselItem key={cat.slug} className="sm:basis-1/2">
            <CategoryCard
              category={cat}
              footer={
                <Link
                  href={`/catalog/${cat.slug}`}
                  className="flex items-center justify-center gap-1.5 text-sm font-medium text-accent hover:text-accent/80"
                >
                  View {cat.name}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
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
