import Link from "next/link";
import { ArrowRight, Phone, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollReveal } from "@/components/scroll-reveal";
import { TrustStrip } from "@/components/trust-strip";
import { FindYourAwardQuiz } from "@/components/find-your-award-quiz";
import { CategoryExplorer } from "@/components/category-explorer";
import { TestimonialsSection } from "@/components/testimonials-section";
import { TrophyViewer3D } from "@/components/trophy-viewer-3d";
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
            Est. {business.since} &middot; Opa-locka, FL
          </span>
          <h1 className="font-heading max-w-2xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            Trophies &amp; engraved awards, built for the moment you win.
          </h1>
          <p className="max-w-xl text-lg text-primary-foreground/80">
            For over 60 years, {business.name} has outfitted championships,
            corporate galas, and quinceañeras across South Florida with
            custom trophies, plaques, medals, and fine engraved gifts.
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

      {/* Trust strip */}
      <section className="border-b border-border bg-secondary/40">
        <TrustStrip />
      </section>

      {/* 3D trophy viewer */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <ScrollReveal className="grid gap-8 md:grid-cols-[1fr_1.1fr] md:items-center">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wide text-accent">
              See It In 3D
            </span>
            <h2 className="font-heading mt-2 text-3xl font-bold text-primary sm:text-4xl">
              Get a real sense of scale before you call
            </h2>
            <p className="mt-4 text-muted-foreground">
              Drag to spin it around, scroll to zoom in on the detail &mdash;
              this sample trophy is shown life-size so you can judge how it
              would feel on a shelf or podium.
            </p>
            <p className="mt-3 text-xs text-muted-foreground">
              Sample model shown for scale &amp; style &mdash; your piece is
              custom-built to your event.
            </p>
          </div>
          <TrophyViewer3D />
        </ScrollReveal>
      </section>

      {/* Find Your Award quiz */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <ScrollReveal>
          <FindYourAwardQuiz />
        </ScrollReveal>
      </section>

      {/* Category explorer */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-10 flex flex-col gap-2">
          <span className="text-sm font-semibold uppercase tracking-wide text-accent">
            What We Engrave
          </span>
          <h2 className="font-heading text-3xl font-bold text-primary sm:text-4xl">
            One shop for every award, every occasion
          </h2>
        </div>
        <CategoryExplorer variant="compact" />
      </section>

      {/* Testimonials */}
      <section className="border-t border-border bg-secondary/40 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ScrollReveal>
            <TestimonialsSection />
          </ScrollReveal>
        </div>
      </section>

      {/* About strip */}
      <section className="border-t border-border bg-secondary/40">
        <ScrollReveal className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:items-center">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wide text-accent">
              Our Story
            </span>
            <h2 className="font-heading mt-2 text-3xl font-bold text-primary sm:text-4xl">
              An Opa-locka tradition since {business.since}
            </h2>
            <p className="mt-4 text-muted-foreground">
              {business.name} has engraved the awards behind South
              Florida&rsquo;s biggest wins &mdash; youth leagues, corporate
              anniversaries, pageants, and everything in between. We&rsquo;re
              proud to still be a family-run shop, with the same commitment
              to craft and service that opened our doors over six decades
              ago.
            </p>
            <Button asChild className="mt-6" variant="secondary">
              <Link href="/about">
                Read Our Story
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <Card className="border-accent/30 bg-primary text-primary-foreground">
            <CardContent className="py-8 text-center">
              <p className="font-heading text-5xl font-bold text-accent">
                {business.yearsInBusiness}+
              </p>
              <p className="mt-2 text-sm uppercase tracking-wide text-primary-foreground/70">
                Years Serving South Florida
              </p>
            </CardContent>
          </Card>
        </ScrollReveal>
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
