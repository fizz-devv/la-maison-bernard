"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { BrandMark } from "./BrandMark";
import { BAKERY } from "@/data/bakery";

const NAV_ITEMS = [
  { href: "/", label: "Accueil" },
  { href: "/la-maison", label: "La Maison" },
  { href: "/chocolats-traiteur", label: "Chocolats & Traiteur" },
  { href: "/horaires-acces", label: "Horaires & Accès" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-porcelain/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3.5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 text-espresso"
          onClick={() => setOpen(false)}
        >
          <BrandMark className="h-10 w-10 shrink-0 transition-transform duration-200 group-hover:scale-[1.03]" />
          <div className="leading-tight">
            <span className="block font-display text-xl font-semibold tracking-tight sm:text-2xl">
              {BAKERY.name}
            </span>
            <span className="block text-[11px] font-medium tracking-[0.14em] text-muted uppercase">
              {BAKERY.city}
            </span>
          </div>
        </Link>

        <nav aria-label="Navigation principale" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-espresso text-porcelain"
                        : "text-cocoa hover:bg-oatmeal hover:text-espresso"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-rule bg-chalk text-espresso md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Navigation mobile"
          className="border-t border-rule bg-chalk px-5 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-lg px-3.5 py-2.5 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-espresso text-porcelain"
                        : "text-cocoa hover:bg-oatmeal"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
