"use client";

import { ShieldCheck, Sparkles, Star, Timer } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useCountUp } from "@/hooks/use-count-up";
import { business } from "@/lib/site-data";

export function TrustStrip() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();
  const years = useCountUp(business.yearsInBusiness, visible);
  const rating = useCountUp(business.googleRating, visible);

  return (
    <div
      ref={ref}
      className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4"
    >
      <div className="flex items-center gap-3">
        <ShieldCheck className="h-8 w-8 shrink-0 text-accent" />
        <div>
          <p className="font-semibold text-primary">
            {Math.round(years)}+ Years in Business
          </p>
          <p className="text-sm text-muted-foreground">
            Trusted by South Florida since {business.since}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Timer className="h-8 w-8 shrink-0 text-accent" />
        <div>
          <p className="font-semibold text-primary">Fast Turnaround</p>
          <p className="text-sm text-muted-foreground">
            Rush orders for league &amp; event deadlines
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Sparkles className="h-8 w-8 shrink-0 text-accent" />
        <div>
          <p className="font-semibold text-primary">Fully Customized</p>
          <p className="text-sm text-muted-foreground">
            Every piece engraved to your specification
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Star className="h-8 w-8 shrink-0 fill-accent text-accent" />
        <div>
          <p className="font-semibold text-primary">
            {rating.toFixed(1)}&#9733; Google Rating
          </p>
          <p className="text-sm text-muted-foreground">
            From {business.googleReviewCount} Google reviews
          </p>
        </div>
      </div>
    </div>
  );
}
