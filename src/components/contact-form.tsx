"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { business } from "@/lib/site-data";

export function ContactForm() {
  const [values, setValues] = useState({
    name: "",
    phone: "",
    category: "",
    message: "",
  });

  const mailtoHref = (() => {
    const subject = encodeURIComponent(
      `Quote request${values.category ? `: ${values.category}` : ""}`,
    );
    const bodyLines: string[] = [];
    if (values.name) bodyLines.push(`Name: ${values.name}`);
    if (values.phone) bodyLines.push(`Phone: ${values.phone}`);
    if (values.category) bodyLines.push(`Interested in: ${values.category}`);
    bodyLines.push("", values.message);
    const body = encodeURIComponent(bodyLines.join("\n"));
    return `mailto:${business.email}?subject=${subject}&body=${body}`;
  })();

  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        window.location.href = mailtoHref;
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            required
            value={values.name}
            onChange={(e) =>
              setValues((v) => ({ ...v, name: e.target.value }))
            }
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            type="tel"
            required
            value={values.phone}
            onChange={(e) =>
              setValues((v) => ({ ...v, phone: e.target.value }))
            }
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="category">What are you looking for?</Label>
        <Input
          id="category"
          placeholder="e.g. Trophies for a soccer league"
          value={values.category}
          onChange={(e) =>
            setValues((v) => ({ ...v, category: e.target.value }))
          }
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          rows={5}
          required
          value={values.message}
          onChange={(e) =>
            setValues((v) => ({ ...v, message: e.target.value }))
          }
        />
      </div>
      <Button type="submit" size="lg" className="w-full sm:w-auto">
        Send Message
      </Button>
      <p className="text-xs text-muted-foreground">
        This opens your email app to send us the details. For faster
        service, call us at {business.phone}.
      </p>
    </form>
  );
}
