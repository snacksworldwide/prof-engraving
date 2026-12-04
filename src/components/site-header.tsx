"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { business, navCategories } from "@/lib/site-data";

const primaryLinks = [
  { href: "/showroom", label: "Showroom" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-accent">
            <Trophy className="h-5 w-5" strokeWidth={2} />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-heading text-base font-bold text-primary sm:text-lg">
              Professional Engraving
            </span>
            <span className="text-[11px] uppercase tracking-wide text-muted-foreground">
              &amp; Trophy · Since {business.since}
            </span>
          </span>
        </Link>

        <NavigationMenu viewport={false} className="hidden lg:flex">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Products</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[340px] grid-cols-2 gap-1 p-2">
                  {navCategories.map((cat) => (
                    <li key={cat.slug}>
                      <NavigationMenuLink asChild>
                        <Link href={`/catalog/${cat.slug}`}>{cat.name}</Link>
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            {primaryLinks.map((link) => (
              <NavigationMenuItem key={link.href}>
                <NavigationMenuLink asChild>
                  <Link href={link.href}>{link.label}</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="hidden items-center gap-3 lg:flex">
          <Button asChild variant="default">
            <a href={business.phoneHref}>
              <Phone className="h-4 w-4" />
              {business.phone}
            </a>
          </Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="lg:hidden">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Open menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px]">
            <SheetHeader>
              <SheetTitle className="font-heading text-primary">
                Professional Engraving
              </SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-1 px-4">
              <p className="mt-2 px-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Products
              </p>
              {navCategories.map((cat) => (
                <SheetClose asChild key={cat.slug}>
                  <Link
                    href={`/catalog/${cat.slug}`}
                    className="rounded-md px-2 py-2 text-sm hover:bg-secondary"
                  >
                    {cat.name}
                  </Link>
                </SheetClose>
              ))}
              <div className="my-2 h-px bg-border" />
              {primaryLinks.map((link) => (
                <SheetClose asChild key={link.href}>
                  <Link
                    href={link.href}
                    className="rounded-md px-2 py-2 text-sm font-medium hover:bg-secondary"
                  >
                    {link.label}
                  </Link>
                </SheetClose>
              ))}
              <Button asChild className="mt-4">
                <a href={business.phoneHref}>
                  <Phone className="h-4 w-4" />
                  {business.phone}
                </a>
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
