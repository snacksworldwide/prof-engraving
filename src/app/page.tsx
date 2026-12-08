import Link from "next/link";
import { ArrowRight, Phone, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/scroll-reveal";
import { TestimonialsSection } from "@/components/testimonials-section";
import { FeaturedCategoryCarousel } from "@/components/featured-category-carousel";
import { business } from "@/lib/site-data";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-15 [background:radial-gradient(circle_at_20%_20%,theme(colors.accent)_0,transparent_45%),radial-gradient(circle_at_80%_0%,theme(colors.accent)_0,transparent_40%)]"
        />
        <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-20 sm:px-6 sm:py-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-medium uppercase tracking-wide text-accent">
            <Sparkles className="h-3.5 w-3.5" />
            Family-Owned &amp; Run Since {business.since}
          </span>
          <h1 className="font-heading max-w-2xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            Trophies &amp; engraved awards, built for the moment you win.
          </h1>
          <p className="max-w-xl text-lg text-primary-foreground/80">
            We&rsquo;re a small, family-run shop in Opa-locka &mdash; the
            same hands-on care and craft our neighbors have trusted for
            custom trophies, plaques, medals, and fine engraved gifts since
            {" "}
            {business.since}.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild size="lg">
              <a href={business.phoneHref}>
                <Phone className="h-4 w-4" />
                Call for a Quote: {business.phone}
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
              <Link href="/showroom">
                Visit the Showroom
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Reviews + Products */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <ScrollReveal className="min-w-0">
            <span className="text-sm font-semibold uppercase tracking-wide text-accent">
              What Our Customers Say
            </span>
            <div className="mt-4">
              <TestimonialsSection variant="spotlight" />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100} className="min-w-0">
            <span className="text-sm font-semibold uppercase tracking-wide text-accent">
              Browse Our Awards
            </span>
            <h2 className="font-heading mt-2 mb-6 text-2xl font-bold text-primary sm:text-3xl">
              Crystal, plaques, trophies, medals &amp; more
            </h2>
            <FeaturedCategoryCarousel />
            <div className="mt-8 text-center">
              <Link
                href="/showroom"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent/80"
              >
                See everything we engrave
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <ScrollReveal className="flex flex-col items-start gap-6 rounded-2xl bg-primary px-6 py-12 text-primary-foreground sm:px-12 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-heading text-2xl font-bold sm:text-3xl">
              Ready to order? Call now for prices &amp; availability.
            </h2>
            <p className="mt-2 text-primary-foreground/75">
              Visit our Opa-locka showroom or give us a call &mdash;
              we&rsquo;ll help you pick the right award for your event.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href={business.phoneHref}>
                <Phone className="h-4 w-4" />
                {business.phone}
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              <Link href="/contact">Get Directions</Link>
            </Button>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
