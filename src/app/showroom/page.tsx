import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/scroll-reveal";
import { CategoryExplorer } from "@/components/category-explorer";
import { business } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Showroom",
  description:
    "Explore every category we engrave — trophies, plaques, medals, crystal, and more — and find the right award for your event.",
};

export default function ShowroomPage() {
  return (
    <div>
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">
            Our Showroom
          </h1>
          <p className="mt-3 max-w-2xl text-primary-foreground/80">
            Filter by occasion to explore every award we make &mdash;
            trophies, plaques, medals, crystal, and more &mdash; then call or
            stop by our Opa-locka location to see them in person.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <CategoryExplorer variant="full" />

        <ScrollReveal className="mt-16 grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="font-heading text-2xl font-bold text-primary">
              Visit Us
            </h2>
            <p className="mt-3 text-muted-foreground">
              {business.address.line1}
              <br />
              {business.address.line2}
            </p>
            <Button asChild className="mt-5">
              <a href={business.phoneHref}>
                <Phone className="h-4 w-4" />
                {business.phone}
              </a>
            </Button>
          </div>
          <div className="overflow-hidden rounded-xl border border-border">
            <iframe
              title="Map to Professional Engraving & Trophy"
              className="h-72 w-full"
              loading="lazy"
              src={`https://www.google.com/maps?q=${encodeURIComponent(
                business.address.full,
              )}&output=embed`}
            />
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
