"use client";

import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contact, navItems } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-cream-100/45 bg-cream-50/82 px-4 py-3 shadow-soft backdrop-blur-xl md:px-5">
        <a href="#top" className="flex items-center gap-3" aria-label="Muskau Café & Wine">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-espresso-800 font-serif text-lg font-semibold text-cream-50">
            M
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-lg font-semibold text-espresso-900">
              Muskau
            </span>
            <span className="block text-xs font-medium uppercase tracking-[0.18em] text-burgundy-700">
              Café & Wine
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Hlavní navigace">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-semibold text-espresso-800 transition hover:bg-espresso-800/10"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button asChild variant="secondary">
            <a href="#kontakt">Kde nás najdete</a>
          </Button>
          <Button asChild>
            <a href={contact.phoneHref}>
              <Phone className="h-4 w-4" />
              Rezervace
            </a>
          </Button>
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-full border border-espresso-800/10 text-espresso-900 md:hidden"
          type="button"
          aria-label={open ? "Zavřít menu" : "Otevřít menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        className={cn(
          "mx-3 mt-2 overflow-hidden rounded-2xl border border-cream-100/60 bg-cream-50/95 shadow-soft backdrop-blur-xl transition-all duration-200 md:hidden",
          open ? "max-h-96 opacity-100" : "max-h-0 border-transparent opacity-0",
        )}
      >
        <nav className="grid gap-1 p-3" aria-label="Mobilní navigace">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-xl px-4 py-3 text-base font-semibold text-espresso-800 hover:bg-espresso-800/10"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <Button asChild className="mt-2">
            <a href={contact.phoneHref}>
              <Phone className="h-4 w-4" />
              Zavolat pro rezervaci
            </a>
          </Button>
        </nav>
      </div>
    </header>
  );
}
