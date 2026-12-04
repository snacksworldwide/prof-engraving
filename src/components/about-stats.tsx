"use client";

import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useCountUp } from "@/hooks/use-count-up";
import { business } from "@/lib/site-data";

export function AboutStats() {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();
  const years = useCountUp(business.yearsInBusiness, visible);

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 gap-5 rounded-xl border border-border bg-secondary/40 p-6 text-center sm:grid-cols-3"
    >
      <div>
        <p className="font-heading text-3xl font-bold text-primary">
          {business.since}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">Since</p>
      </div>
      <div>
        <p className="font-heading text-3xl font-bold text-primary">
          {Math.round(years)}+
        </p>
        <p className="mt-1 text-sm text-muted-foreground">Years</p>
      </div>
      <div>
        <p className="font-heading text-3xl font-bold text-primary">
          Family
        </p>
        <p className="mt-1 text-sm text-muted-foreground">Owned</p>
      </div>
    </div>
  );
}
