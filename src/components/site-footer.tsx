import Link from "next/link";
import { Mail, MapPin, Phone, Printer, Trophy } from "lucide-react";
import { business, navCategories } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <Trophy className="h-4.5 w-4.5" strokeWidth={2} />
            </span>
            <span className="font-heading text-lg font-bold">
              Professional Engraving &amp; Trophy
            </span>
          </div>
          <p className="mt-4 text-sm text-primary-foreground/70">
            {business.tagline}. Custom trophies, plaques, and engraved
            awards for corporate and sports events in South Florida.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-accent">
            Products
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-primary-foreground/80">
            {navCategories.slice(0, 6).map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={`/catalog/${cat.slug}`}
                  className="hover:text-accent"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-accent">
            Company
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-primary-foreground/80">
            <li>
              <Link href="/showroom" className="hover:text-accent">
                Showroom
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-accent">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-accent">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-accent">
            Visit or Call
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/80">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>
                {business.address.line1}
                <br />
                {business.address.line2}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-accent" />
              <a href={business.phoneHref} className="hover:text-accent">
                {business.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Printer className="h-4 w-4 shrink-0 text-accent" />
              <span>{business.fax}</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-accent" />
              <a
                href={`mailto:${business.email}`}
                className="hover:text-accent"
              >
                {business.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 py-5 text-center text-xs text-primary-foreground/60">
        © {business.copyrightYear} Professional Engraving &amp; Trophy.
        Serving South Florida since {business.since}.
      </div>
    </footer>
  );
}
