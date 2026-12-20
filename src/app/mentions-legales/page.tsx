import type { Metadata } from "next";
import { BAKERY, SITE_URL, getFullAddress } from "@/data/bakery";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: `Mentions légales de ${BAKERY.name}, boulangerie, pâtisserie et traiteur à ${BAKERY.city}.`,
  alternates: {
    canonical: `${SITE_URL}/mentions-legales`,
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function MentionsLegalesPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-16">
      <h1 className="font-display text-4xl font-semibold text-espresso">
        Mentions légales
      </h1>

      <section className="atelier-card mt-8 space-y-5 rounded-2xl p-6 text-sm leading-relaxed text-cocoa sm:p-8">
        <div>
          <h2 className="font-display text-xl font-semibold text-espresso">
            Éditeur du site
          </h2>
          <p className="mt-1.5">
            <strong>{BAKERY.legal.denomination}</strong> — {BAKERY.legal.forme}
            <br />
            Siège social : {getFullAddress()}
            <br />
            Établissement secondaire : {BAKERY.secondLocation.name},{" "}
            {BAKERY.secondLocation.street}, {BAKERY.secondLocation.postalCode}{" "}
            {BAKERY.secondLocation.city}
            <br />
            Co-gérants : {BAKERY.legal.dirigeants}
            <br />
            SIREN : {BAKERY.legal.siren} ({BAKERY.legal.rcs})
            <br />
            SIRET siège : {BAKERY.legal.siretSiege}
            <br />
            SIRET secondaire : {BAKERY.legal.siretSecondaire}
            <br />
            TVA intracommunautaire : {BAKERY.legal.tva}
          </p>
          <p className="mt-3">
            Téléphone :{" "}
            <a href={BAKERY.phoneHref} className="underline">
              {BAKERY.phoneDisplay}
            </a>
            <br />
            E-mail :{" "}
            <a
              href={BAKERY.emailHref}
              className="block break-words text-[12.5px] underline sm:inline sm:text-sm"
            >
              {BAKERY.email}
            </a>
          </p>
        </div>

        <div className="hairline-rule" />

        <div>
          <h2 className="font-display text-xl font-semibold text-espresso">
            Hébergement
          </h2>
          <p className="mt-1.5">
            Ce site est hébergé par Vercel Inc., 440 N Barranca Ave #4133,
            Covina, CA 91723, États-Unis.
          </p>
        </div>

        <div className="hairline-rule" />

        <div>
          <h2 className="font-display text-xl font-semibold text-espresso">
            Données personnelles
          </h2>
          <p className="mt-1.5">
            Ce site vitrine ne dépose aucun cookie publicitaire et ne collecte
            aucune donnée personnelle via formulaire. Les échanges initiés par
            téléphone ou par e-mail servent uniquement à répondre à vos demandes
            et commandes.
          </p>
        </div>
      </section>
    </div>
  );
}
