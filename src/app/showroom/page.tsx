import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { business, categories } from "@/lib/site-data";
import { categoryIcons } from "@/lib/category-icons";

export const metadata: Metadata = {
  title: "Showroom",
  description:
    "Visit our North Miami showroom to see trophies, plaques, medals, and engraved awards in person.",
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
            Stop by our North Miami location to see samples of every award
            we make &mdash; trophies, plaques, medals, crystal, and more
            &mdash; and talk through your order in person.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {categories.map((cat) => {
            const Icon = categoryIcons[cat.slug];
            return (
              <div
                key={cat.slug}
                className="flex aspect-square flex-col items-center justify-center gap-2 rounded-lg border border-border bg-secondary/60 p-3 text-center"
              >
                {Icon ? (
                  <Icon className="h-8 w-8 text-primary/30" />
                ) : null}
                <span className="text-xs font-medium text-muted-foreground">
                  {cat.name}
                </span>
              </div>
            );
          })}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          Showroom photography coming soon.
        </p>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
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
        </div>
      </section>
    </div>
  );
}
