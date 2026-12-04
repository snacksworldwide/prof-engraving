import Link from "next/link";
import { ArrowRight, Phone, ShieldCheck, Sparkles, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { business, categories } from "@/lib/site-data";
import { categoryIcons } from "@/lib/category-icons";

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
            Est. {business.since} &middot; North Miami, FL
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
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-8 w-8 text-accent" />
            <div>
              <p className="font-semibold text-primary">60+ Years in Business</p>
              <p className="text-sm text-muted-foreground">
                Trusted by South Florida since {business.since}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Timer className="h-8 w-8 text-accent" />
            <div>
              <p className="font-semibold text-primary">Fast Turnaround</p>
              <p className="text-sm text-muted-foreground">
                Rush orders for league &amp; event deadlines
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Sparkles className="h-8 w-8 text-accent" />
            <div>
              <p className="font-semibold text-primary">Fully Customized</p>
              <p className="text-sm text-muted-foreground">
                Every piece engraved to your specification
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Category grid */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-10 flex flex-col gap-2">
          <span className="text-sm font-semibold uppercase tracking-wide text-accent">
            What We Engrave
          </span>
          <h2 className="font-heading text-3xl font-bold text-primary sm:text-4xl">
            One shop for every award, every occasion
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const Icon = categoryIcons[cat.slug];
            return (
              <Link key={cat.slug} href={`/catalog/${cat.slug}`}>
                <Card className="h-full transition-colors hover:border-accent/60 hover:shadow-md">
                  <CardHeader>
                    <span className="mb-2 flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-accent">
                      {Icon ? <Icon className="h-5.5 w-5.5" /> : null}
                    </span>
                    <CardTitle className="font-heading text-xl text-primary">
                      {cat.name}
                    </CardTitle>
                    <CardDescription>{cat.short}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                      View {cat.name}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* About strip */}
      <section className="border-t border-border bg-secondary/40">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:items-center">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wide text-accent">
              Our Story
            </span>
            <h2 className="font-heading mt-2 text-3xl font-bold text-primary sm:text-4xl">
              A North Miami tradition since {business.since}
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
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col items-start gap-6 rounded-2xl bg-primary px-6 py-12 text-primary-foreground sm:px-12 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-heading text-2xl font-bold sm:text-3xl">
              Ready to order? Call now for prices &amp; availability.
            </h2>
            <p className="mt-2 text-primary-foreground/75">
              Visit our North Miami showroom or give us a call &mdash;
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
        </div>
      </section>
    </div>
  );
}
