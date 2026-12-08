"use client";

import { Star } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useCountUp } from "@/hooks/use-count-up";
import { business, testimonials } from "@/lib/site-data";

function initials(name: string) {
  return name
    .replace(/[^\p{L}\s]/gu, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={
            i < Math.round(rating)
              ? "h-4 w-4 fill-accent text-accent"
              : "h-4 w-4 text-muted-foreground/30"
          }
        />
      ))}
    </div>
  );
}

export function TestimonialsSection({
  variant = "grid",
}: {
  variant?: "grid" | "spotlight";
}) {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();
  const rating = useCountUp(business.googleRating, visible, 1000);
  const count = useCountUp(business.googleReviewCount, visible, 1000);
  const spotlight = variant === "spotlight";

  return (
    <div>
      <div
        ref={ref}
        className={
          spotlight
            ? "mb-8 flex flex-col gap-3"
            : "mb-10 flex flex-col items-center gap-3 text-center"
        }
      >
        <Stars rating={business.googleRating} />
        <p
          className={
            spotlight
              ? "font-heading text-4xl font-bold text-primary"
              : "font-heading text-3xl font-bold text-primary"
          }
        >
          {rating.toFixed(1)}&#9733; &middot; {Math.round(count)} Google
          Reviews
        </p>
        <a
          href={business.googleReviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-accent hover:text-accent/80"
        >
          Read all reviews on Google &rarr;
        </a>
      </div>

      <Carousel
        opts={{ align: "start", loop: true }}
        className={spotlight ? "px-8" : "px-10"}
      >
        <CarouselContent>
          {testimonials.map((t) => (
            <CarouselItem
              key={t.id}
              className={spotlight ? "basis-full" : "sm:basis-1/2 lg:basis-1/3"}
            >
              <div
                className={
                  spotlight
                    ? "flex h-full flex-col gap-5 rounded-2xl border border-accent/20 bg-secondary/40 p-8"
                    : "flex h-full flex-col gap-4 rounded-xl border border-border bg-secondary/40 p-6"
                }
              >
                <Stars rating={t.rating} />
                <p
                  className={
                    spotlight
                      ? "flex-1 text-lg leading-relaxed text-foreground"
                      : "flex-1 text-sm text-muted-foreground"
                  }
                >
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <Avatar size={spotlight ? "lg" : "default"}>
                    <AvatarFallback>{initials(t.name)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium text-primary">
                      {t.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {t.context ? `${t.context} · ` : ""}
                      {t.relativeTime}
                    </p>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}
