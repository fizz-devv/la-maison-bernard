import Link from "next/link";
import { ArrowRight, Star, MapPin, Phone, Clock } from "lucide-react";
import { BAKERY, getFullAddress } from "@/data/bakery";

export default function HomePage() {
  return (
    <div>
      {/* Bloc 1 : Hero éditorial avec vraie photo de la vitrine */}
      <section className="mx-auto max-w-5xl px-5 pt-9 pb-12 sm:px-8 sm:pt-14 sm:pb-16">
        <div className="grid items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-rule bg-chalk px-3.5 py-1 text-xs font-semibold tracking-[0.12em] text-copper uppercase">
              <span>Boulangerie · Pâtisserie · Traiteur</span>
            </p>

            <h1 className="mt-5 font-display text-5xl leading-[1.03] font-semibold text-espresso sm:text-6xl">
              {BAKERY.name}
            </h1>

            <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted sm:text-xl">
              Pains au levain naturel, viennoiseries, pâtisseries et chocolats
              maison à{" "}
              <span className="font-medium text-espresso">{BAKERY.city}</span>,
              ouverts en {BAKERY.openedShort.toLowerCase()} par {BAKERY.founders}.
            </p>

            <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-rule bg-oatmeal/70 px-4 py-2 text-sm text-espresso">
              <Star
                className="h-4 w-4 fill-copper text-copper"
                aria-hidden="true"
              />
              <span className="font-semibold">{BAKERY.rating.value}/5</span>
              <span className="text-muted">
                · {BAKERY.rating.count} avis Google
              </span>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/chocolats-traiteur"
                className="inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3 text-sm font-semibold text-porcelain transition-colors hover:bg-cocoa"
              >
                <span>Découvrir nos spécialités</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/horaires-acces"
                className="inline-flex items-center gap-2 rounded-full border border-rule bg-chalk px-6 py-3 text-sm font-semibold text-espresso transition-colors hover:bg-oatmeal"
              >
                <span>Horaires &amp; accès</span>
              </Link>
            </div>
          </div>

          <div className="flex justify-center md:col-span-5 md:justify-end">
            <figure className="atelier-card w-full max-w-[300px] overflow-hidden rounded-2xl p-2.5 shadow-[0_12px_36px_rgba(31,24,21,0.08)] sm:max-w-[320px]">
              <div className="overflow-hidden rounded-xl bg-oatmeal">
                <img
                  src="/images/vitrine-boulangerie.jpg"
                  alt="Vitrine intérieure de La Maison Bernard : viennoiseries dorées et pains artisanaux"
                  width={450}
                  height={600}
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <figcaption className="px-2 pt-2.5 pb-1 text-center text-xs text-muted">
                La vitrine · {BAKERY.city}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Bloc 2 : Trois savoir-faire */}
      <section className="atelier-band py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-copper uppercase">
                À l&apos;atelier
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-espresso sm:text-4xl">
                Nos savoir-faire
              </h2>
            </div>
            <Link
              href="/la-maison"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-copper hover:text-copper-dark"
            >
              <span>L&apos;histoire de la maison</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {BAKERY.specialties.map((item, idx) => (
              <article
                key={item.title}
                className="atelier-card flex flex-col rounded-2xl p-6"
              >
                <span className="font-display text-2xl font-semibold text-copper">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold text-espresso">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bloc 3 : Repères pratiques */}
      <section className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="atelier-card grid gap-6 rounded-2xl p-6 sm:p-8 md:grid-cols-3 md:items-center">
          <div className="flex items-start gap-3">
            <MapPin
              className="mt-0.5 h-5 w-5 shrink-0 text-copper"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">
                Boutique principale
              </p>
              <p className="mt-1 text-sm font-medium text-espresso">
                {getFullAddress()}
              </p>
              <p className="mt-0.5 text-xs text-muted">
                Également aux Halles de Dunkerque
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone
              className="mt-0.5 h-5 w-5 shrink-0 text-copper"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">
                Téléphone
              </p>
              <a
                href={BAKERY.phoneHref}
                className="mt-1 block text-sm font-semibold text-espresso hover:text-copper"
              >
                {BAKERY.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock
              className="mt-0.5 h-5 w-5 shrink-0 text-copper"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] text-muted uppercase">
                Horaires
              </p>
              <p className="mt-1 text-sm font-medium text-espresso">
                Lun–ven 6h–19h · Sam 6h30–19h
              </p>
              <Link
                href="/horaires-acces"
                className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-copper hover:text-copper-dark"
              >
                <span>Dimanche &amp; Dunkerque</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
