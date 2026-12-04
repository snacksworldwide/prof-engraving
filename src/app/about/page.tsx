import type { Metadata } from "next";
import { Phone, ShieldCheck, Sparkles, Timer, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/scroll-reveal";
import { AboutStats } from "@/components/about-stats";
import { business } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About Us",
  description: `${business.name} has engraved trophies, plaques, and awards in Opa-locka, FL since ${business.since}.`,
};

const values = [
  {
    icon: ShieldCheck,
    title: "Six Decades of Trust",
    body: `Opened in ${business.since}, we've built our reputation one award at a time, through generations of South Florida teams, schools, and companies.`,
  },
  {
    icon: Users,
    title: "Family-Run Craft",
    body: "We're a family-run shop, and every piece that leaves our shop gets the same hands-on attention it would have 60 years ago.",
  },
  {
    icon: Timer,
    title: "Built for Deadlines",
    body: "Leagues end on a schedule and galas have a date on the calendar — we work around your deadline, not the other way around.",
  },
  {
    icon: Sparkles,
    title: "Fully Customized",
    body: "From the engraving plate to the figure on top, every trophy and plaque is built to your event, your branding, and your budget.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">
            {business.tagline}
          </h1>
          <p className="mt-3 max-w-2xl text-primary-foreground/80">
            {business.name} has been Opa-locka&rsquo;s trophy and
            engraving shop since {business.since} &mdash; outfitting
            championships, corporate galas, and family celebrations across
            South Florida for more than {business.yearsInBusiness} years.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <ScrollReveal>
          <AboutStats />
        </ScrollReveal>

        <ScrollReveal delay={100} className="mt-10 grid gap-5 sm:grid-cols-2">
          {values.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="flex gap-4 rounded-xl border border-border bg-secondary/40 p-6"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary text-accent">
                <Icon className="h-5.5 w-5.5" />
              </span>
              <div>
                <h3 className="font-heading text-lg font-bold text-primary">
                  {title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{body}</p>
              </div>
            </div>
          ))}
        </ScrollReveal>

        <ScrollReveal
          delay={150}
          className="mt-14 flex flex-col items-start gap-6 rounded-2xl bg-primary px-6 py-10 text-primary-foreground sm:px-10 md:flex-row md:items-center md:justify-between"
        >
          <div>
            <h2 className="font-heading text-2xl font-bold">
              Come see us in Opa-locka
            </h2>
            <p className="mt-2 text-primary-foreground/75">
              {business.address.line1}, {business.address.line2}
            </p>
          </div>
          <Button asChild size="lg">
            <a href={business.phoneHref}>
              <Phone className="h-4 w-4" />
              {business.phone}
            </a>
          </Button>
        </ScrollReveal>
      </section>
    </div>
  );
}
