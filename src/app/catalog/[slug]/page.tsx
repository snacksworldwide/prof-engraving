import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { business, categories } from "@/lib/site-data";
import { categoryIcons } from "@/lib/category-icons";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return categories.map((c) => ({ slug: c.slug }));
}

function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return {
    title: category.name,
    description: category.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const Icon = categoryIcons[category.slug];
  const otherCategories = categories.filter((c) => c.slug !== category.slug);

  return (
    <div>
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-14 sm:px-6">
          <nav className="text-xs text-primary-foreground/60">
            <Link href="/" className="hover:text-accent">
              Home
            </Link>{" "}
            / <span className="text-primary-foreground/80">{category.name}</span>
          </nav>
          <div className="flex items-center gap-3">
            {Icon ? (
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <Icon className="h-6 w-6" />
              </span>
            ) : null}
            <h1 className="font-heading text-3xl font-bold sm:text-4xl">
              {category.name}
            </h1>
          </div>
          <p className="max-w-2xl text-primary-foreground/80">
            {category.description}
          </p>
          <div className="pt-2">
            <Button asChild size="lg">
              <a href={business.phoneHref}>
                <Phone className="h-4 w-4" />
                Call for Prices: {business.phone}
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="font-heading text-2xl font-bold text-primary">
              What&rsquo;s Available
            </h2>
            <ul className="mt-6 space-y-3">
              {category.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <span className="text-muted-foreground">{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="flex aspect-square items-center justify-center rounded-lg border border-border bg-secondary/60"
                >
                  {Icon ? (
                    <Icon className="h-9 w-9 text-primary/25" />
                  ) : null}
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Showroom photos coming soon &mdash; call or stop by to see our
              full {category.name.toLowerCase()} selection in person.
            </p>
          </div>

          <Card className="h-fit border-accent/30">
            <CardContent className="space-y-4 py-6">
              <h3 className="font-heading text-lg font-bold text-primary">
                Get a Quote
              </h3>
              <p className="text-sm text-muted-foreground">
                Pricing depends on size, material, and engraving &mdash; call
                now for prices and availability, or stop by our North Miami
                showroom.
              </p>
              <Button asChild className="w-full">
                <a href={business.phoneHref}>
                  <Phone className="h-4 w-4" />
                  {business.phone}
                </a>
              </Button>
              <Button asChild variant="secondary" className="w-full">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="mt-16">
          <h2 className="font-heading text-xl font-bold text-primary">
            Explore More Products
          </h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {otherCategories.map((c) => (
              <Link
                key={c.slug}
                href={`/catalog/${c.slug}`}
                className="inline-flex items-center gap-1 rounded-full border border-border px-3.5 py-1.5 text-sm text-primary hover:border-accent hover:text-accent"
              >
                {c.name}
                <ArrowRight className="h-3 w-3" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
