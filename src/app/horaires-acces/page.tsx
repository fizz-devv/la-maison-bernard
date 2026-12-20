import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, ExternalLink, CreditCard } from "lucide-react";
import { BAKERY, SITE_URL, getFullAddress } from "@/data/bakery";

export const metadata: Metadata = {
  title: "Horaires & Accès",
  description:
    "Adresse, itinéraire Google Maps, horaires, téléphone et informations pratiques de La Maison Bernard à Cappelle-la-Grande (59180) et aux Halles de Dunkerque.",
  alternates: {
    canonical: `${SITE_URL}/horaires-acces`,
  },
};

export default function HorairesAccesPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-16">
      {/* Bloc 1 : En-tête */}
      <header>
        <p className="text-xs font-semibold tracking-[0.14em] text-copper uppercase">
          Venir à la boutique
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-espresso sm:text-5xl">
          Horaires &amp; Accès
        </h1>
        <p className="mt-3 text-lg text-muted">
          Retrouvez-nous au {getFullAddress()}.
        </p>
      </header>

      {/* Bloc 2 : Cappelle-la-Grande — Coordonnées & Horaires */}
      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="atelier-card flex flex-col justify-between rounded-2xl p-6 sm:p-7">
          <div>
            <div className="flex items-center gap-2 text-copper">
              <MapPin className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-display text-2xl font-semibold text-espresso">
                {BAKERY.city}
              </h2>
            </div>

            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="text-xs font-semibold tracking-[0.1em] text-muted uppercase">
                  Adresse
                </dt>
                <dd className="mt-1 text-base font-medium text-espresso">
                  {BAKERY.name}
                  <br />
                  {BAKERY.street}
                  <br />
                  {BAKERY.postalCode} {BAKERY.city}
                </dd>
              </div>

              <div>
                <dt className="text-xs font-semibold tracking-[0.1em] text-muted uppercase">
                  Téléphone
                </dt>
                <dd className="mt-1">
                  <a
                    href={BAKERY.phoneHref}
                    className="inline-flex items-center gap-2 text-base font-semibold text-espresso hover:text-copper"
                  >
                    <Phone className="h-4 w-4 text-copper" aria-hidden="true" />
                    <span>{BAKERY.phoneDisplay}</span>
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs font-semibold tracking-[0.1em] text-muted uppercase">
                  E-mail
                </dt>
                <dd className="mt-1">
                  <a
                    href={BAKERY.emailHref}
                    className="inline-flex items-center gap-2 break-all text-sm font-medium text-espresso hover:text-copper"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-copper"
                      aria-hidden="true"
                    />
                    <span>{BAKERY.email}</span>
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <a
            href={BAKERY.mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-copper px-5 py-3 text-sm font-semibold text-chalk transition-colors hover:bg-copper-dark"
          >
            <span>Itinéraire Google Maps</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="atelier-card rounded-2xl p-6 sm:p-7">
          <div className="flex items-center gap-2 text-copper">
            <Clock className="h-5 w-5" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold text-espresso">
              Horaires d&apos;ouverture
            </h2>
          </div>

          <dl className="mt-5 divide-y divide-rule text-sm">
            {BAKERY.openingHours.map((item) => (
              <div
                key={item.day}
                className="flex items-center justify-between gap-4 py-2.5"
              >
                <dt className="font-medium text-espresso">{item.day}</dt>
                <dd
                  className={
                    item.closed
                      ? "text-muted italic"
                      : "font-medium text-cocoa"
                  }
                >
                  {item.hours}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-4 rounded-xl bg-oatmeal px-3.5 py-2.5 text-xs leading-relaxed text-muted">
            Horaires susceptibles d&apos;évoluer les jours fériés ou pendant les
            fêtes : n&apos;hésitez pas à appeler la boutique avant votre visite.
          </p>
        </div>
      </section>

      {/* Bloc 3 : Stand secondaire Dunkerque + Infos pratiques */}
      <section className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="atelier-card rounded-2xl p-6 sm:p-7">
          <p className="text-xs font-semibold tracking-[0.12em] text-copper uppercase">
            Stand secondaire · Dunkerque
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-espresso">
            {BAKERY.secondLocation.name}
          </h2>
          <p className="mt-1 text-sm text-muted">
            {BAKERY.secondLocation.street}, {BAKERY.secondLocation.postalCode}{" "}
            {BAKERY.secondLocation.city} — {BAKERY.secondLocation.description}
          </p>

          <dl className="mt-4 divide-y divide-rule text-sm">
            {BAKERY.secondLocation.hours.map((item) => (
              <div
                key={item.day}
                className="flex items-center justify-between gap-4 py-1.5"
              >
                <dt className="font-medium text-espresso">{item.day}</dt>
                <dd
                  className={
                    item.closed ? "text-muted italic" : "text-cocoa"
                  }
                >
                  {item.hours}
                </dd>
              </div>
            ))}
          </dl>

          <a
            href={BAKERY.secondLocation.mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-copper hover:text-copper-dark"
          >
            <span>Itinéraire Google Maps (Dunkerque)</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="atelier-card rounded-2xl p-6 sm:p-7">
          <div className="flex items-center gap-2 text-copper">
            <CreditCard className="h-5 w-5" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold text-espresso">
              Infos pratiques
            </h2>
          </div>

          <div className="mt-5 space-y-4 text-sm text-cocoa">
            <div>
              <p className="text-xs font-semibold tracking-[0.1em] text-muted uppercase">
                Moyens de paiement acceptés
              </p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {BAKERY.practical.payments.map((pay) => (
                  <li
                    key={pay}
                    className="rounded-full border border-rule bg-porcelain px-3 py-1 text-xs font-medium text-espresso"
                  >
                    {pay}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold tracking-[0.1em] text-muted uppercase">
                Accès &amp; stationnement
              </p>
              <p className="mt-1.5 leading-relaxed">
                {BAKERY.practical.transit}
              </p>
              <p className="mt-1 leading-relaxed">
                {BAKERY.practical.parking}
              </p>
              <p className="mt-1 leading-relaxed text-muted">
                {BAKERY.practical.accessibility}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
