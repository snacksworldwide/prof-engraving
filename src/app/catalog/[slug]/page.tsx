import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CheckCircle2, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RelatedCategoriesCarousel } from "@/components/related-categories-carousel";
import { TrophyViewer3D } from "@/components/trophy-viewer-3d";
import { business, categories, categoryTags } from "@/lib/site-data";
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

      {category.slug === "trophies" && (
        <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
          <h2 className="font-heading mb-4 text-xl font-bold text-primary">
            See It In 3D
          </h2>
          <TrophyViewer3D />
          <p className="mt-3 text-xs text-muted-foreground">
            Sample model shown for scale &amp; style &mdash; your piece is
            custom-built to your event.
          </p>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <Tabs defaultValue="highlights">
            <TabsList>
              <TabsTrigger value="highlights">Highlights</TabsTrigger>
              <TabsTrigger value="perfect-for">Perfect For</TabsTrigger>
              <TabsTrigger value="ordering">Ordering &amp; Turnaround</TabsTrigger>
            </TabsList>

            <TabsContent value="highlights" className="mt-6">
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
            </TabsContent>

            <TabsContent value="perfect-for" className="mt-6">
              <h2 className="font-heading text-2xl font-bold text-primary">
                Perfect For
              </h2>
              <div className="mt-6 flex flex-wrap gap-2">
                {category.tags.map((tagSlug) => {
                  const tag = categoryTags.find((t) => t.slug === tagSlug);
                  if (!tag) return null;
                  return (
                    <Badge key={tagSlug} variant="secondary" className="px-3 py-1 text-sm">
                      {tag.label}
                    </Badge>
                  );
                })}
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                Not sure this is the right fit? Call us and describe your
                event &mdash; we&rsquo;ll point you to the category that
                makes sense.
              </p>
            </TabsContent>

            <TabsContent value="ordering" className="mt-6">
              <h2 className="font-heading text-2xl font-bold text-primary">
                Ordering &amp; Turnaround
              </h2>
              <ul className="mt-6 space-y-3 text-muted-foreground">
                <li>
                  Pricing depends on size, material, and engraving &mdash;
                  call for prices and availability.
                </li>
                <li>
                  Rush orders are available for league and event deadlines
                  &mdash; just ask when you call.
                </li>
                <li>
                  Prefer to see it in person? Stop by our Opa-locka
                  showroom to view samples and talk through your order.
                </li>
              </ul>
            </TabsContent>
          </Tabs>

          <Card className="h-fit border-accent/30">
            <CardContent className="space-y-4 py-6">
              <h3 className="font-heading text-lg font-bold text-primary">
                Get a Quote
              </h3>
              <p className="text-sm text-muted-foreground">
                Pricing depends on size, material, and engraving &mdash; call
                now for prices and availability, or stop by our Opa-locka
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
          <div className="mt-6">
            <RelatedCategoriesCarousel excludeSlug={category.slug} />
          </div>
        </div>
      </section>
    </div>
  );
}
