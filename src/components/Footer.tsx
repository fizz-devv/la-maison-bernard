import Link from "next/link";
import { BAKERY, getFullAddress } from "@/data/bakery";

export function Footer() {
  return (
    <footer className="border-t border-rule bg-oatmeal pb-24 text-cocoa sm:pb-24">
      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <p className="font-display text-2xl font-semibold text-espresso">
              {BAKERY.name}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              {BAKERY.subtitle}
            </p>
            <p className="mt-3 text-xs text-muted">
              Maison artisanale ouverte le {BAKERY.openedLabel} par{" "}
              {BAKERY.founders}.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-copper uppercase">
              La Boutique
            </p>
            <p className="mt-2.5 text-sm leading-relaxed">
              {getFullAddress()}
            </p>
            <p className="mt-1.5 text-sm">
              <a
                href={BAKERY.phoneHref}
                className="font-medium text-espresso underline decoration-rule underline-offset-4 hover:decoration-copper"
              >
                {BAKERY.phoneDisplay}
              </a>
            </p>
            <p className="mt-1 text-sm break-all">
              <a
                href={BAKERY.emailHref}
                className="text-muted underline decoration-rule underline-offset-4 hover:text-espresso hover:decoration-copper"
              >
                {BAKERY.email}
              </a>
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-copper uppercase">
              Navigation
            </p>
            <ul className="mt-2.5 space-y-1.5 text-sm">
              <li>
                <Link href="/" className="hover:text-copper">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/la-maison" className="hover:text-copper">
                  La Maison
                </Link>
              </li>
              <li>
                <Link href="/chocolats-traiteur" className="hover:text-copper">
                  Chocolats &amp; Traiteur
                </Link>
              </li>
              <li>
                <Link href="/horaires-acces" className="hover:text-copper">
                  Horaires &amp; Accès
                </Link>
              </li>
              <li>
                <Link
                  href="/mentions-legales"
                  className="text-muted hover:text-copper"
                >
                  Mentions légales
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="hairline-rule my-7" />

        <div className="flex flex-col justify-between gap-2 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {BAKERY.name} — {BAKERY.city}
          </p>
          <a
            href={BAKERY.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-copper"
          >
            Itinéraire Google Maps
          </a>
        </div>
      </div>
    </footer>
  );
}
