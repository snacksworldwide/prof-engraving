import type { Metadata } from "next";
import { Mail, MapPin, Phone, Printer } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ContactForm } from "@/components/contact-form";
import { business } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${business.name} in North Miami, FL — call ${business.phone} for prices and availability.`,
};

export default function ContactPage() {
  return (
    <div>
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h1 className="font-heading text-3xl font-bold sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-3 max-w-2xl text-primary-foreground/80">
            Call now for prices and availability, or send us the details
            below and we&rsquo;ll follow up.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1fr_1.2fr]">
          <div className="space-y-6">
            <Card>
              <CardContent className="space-y-4 py-6">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <p className="font-medium text-primary">Address</p>
                    <p className="text-sm text-muted-foreground">
                      {business.address.line1}
                      <br />
                      {business.address.line2}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <p className="font-medium text-primary">Phone</p>
                    <a
                      href={business.phoneHref}
                      className="text-sm text-muted-foreground hover:text-accent"
                    >
                      {business.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Printer className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <p className="font-medium text-primary">Fax</p>
                    <p className="text-sm text-muted-foreground">
                      {business.fax}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <p className="font-medium text-primary">Email</p>
                    <a
                      href={`mailto:${business.email}`}
                      className="text-sm text-muted-foreground hover:text-accent"
                    >
                      {business.email}
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
            <div className="overflow-hidden rounded-xl border border-border">
              <iframe
                title="Map to Professional Engraving & Trophy"
                className="h-60 w-full"
                loading="lazy"
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  business.address.full,
                )}&output=embed`}
              />
            </div>
          </div>

          <Card>
            <CardContent className="py-6">
              <ContactForm />
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
