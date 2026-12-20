import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Star, MapPin } from "lucide-react";
import { BAKERY, SITE_URL } from "@/data/bakery";

export const metadata: Metadata = {
  title: "La Maison",
  description:
    "Découvrez La Maison Bernard à Cappelle-la-Grande : une boulangerie, pâtisserie et chocolaterie artisanale ouverte le 11 octobre 2023 par Lucas & Aline.",
  alternates: {
    canonical: `${SITE_URL}/la-maison`,
  },
};

export default function LaMaisonPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-16">
      {/* Bloc 1 : Histoire + photo réelle façade */}
      <section className="grid items-center gap-10 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="text-xs font-semibold tracking-[0.14em] text-copper uppercase">
            Notre histoire
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-espresso sm:text-5xl">
            Une maison artisanale à {BAKERY.city}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Ouverte le {BAKERY.openedLabel} par{" "}
            <span className="font-medium text-espresso">{BAKERY.founders}</span>,{" "}
            {BAKERY.name} propose chaque jour une fabrication artisanale à
            partir de matières premières de qualité : pains au levain naturel,
            viennoiseries, pâtisseries, chocolats maison et traiteur.
          </p>
          <div className="mt-6 flex items-center gap-3 rounded-xl border border-rule bg-oatmeal/75 p-4">
            <Star
              className="h-5 w-5 shrink-0 fill-copper text-copper"
              aria-hidden="true"
            />
            <p className="text-sm text-espresso">
              <strong className="font-semibold">
                {BAKERY.rating.value}/5 sur Google
              </strong>{" "}
              <span className="text-muted">
                ({BAKERY.rating.count} avis clients)
              </span>
            </p>
          </div>
        </div>

        <div className="flex justify-center md:col-span-5 md:justify-end">
          <figure className="w-full max-w-[285px] overflow-hidden rounded-2xl border border-espresso/15 bg-espresso p-2.5 shadow-[0_12px_32px_rgba(31,24,21,0.14)]">
            <div className="overflow-hidden rounded-xl bg-cocoa">
              <img
                src="/images/facade-boutique.jpg"
                alt="Façade de la boulangerie pâtisserie La Maison Bernard à Cappelle-la-Grande"
                width={407}
                height={509}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <figcaption className="px-2 pt-2.5 pb-1 text-center text-xs text-porcelain/80">
              {BAKERY.street}, {BAKERY.city}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Bloc 2 : Deux adresses dans le Dunkerquois */}
      <section className="atelier-card mt-12 rounded-2xl p-6 sm:p-8">
        <p className="text-xs font-semibold tracking-[0.14em] text-copper uppercase">
          Nos points de vente
        </p>
        <h2 className="mt-1 font-display text-3xl font-semibold text-espresso">
          À Cappelle-la-Grande &amp; à Dunkerque
        </h2>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-rule bg-porcelain p-5">
            <div className="flex items-center gap-2 text-copper">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.12em] uppercase">
                Boutique principale
              </p>
            </div>
            <h3 className="mt-2 font-display text-2xl font-semibold text-espresso">
              {BAKERY.city}
            </h3>
            <p className="mt-1 text-sm text-muted">
              {BAKERY.street}, {BAKERY.postalCode} {BAKERY.city}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-cocoa">
              Boulangerie au levain naturel, viennoiseries, pâtisseries,
              chocolats maison et traiteur.
            </p>
          </div>

          <div className="rounded-xl border border-rule bg-porcelain p-5">
            <div className="flex items-center gap-2 text-copper">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.12em] uppercase">
                Stand secondaire
              </p>
            </div>
            <h3 className="mt-2 font-display text-2xl font-semibold text-espresso">
              {BAKERY.secondLocation.name}
            </h3>
            <p className="mt-1 text-sm text-muted">
              {BAKERY.secondLocation.street}, {BAKERY.secondLocation.postalCode}{" "}
              {BAKERY.secondLocation.city}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-cocoa">
              {BAKERY.secondLocation.description}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <Link
            href="/horaires-acces"
            className="inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-sm font-semibold text-porcelain transition-colors hover:bg-cocoa"
          >
            <span>Voir les horaires et itinéraires</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
