import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { BAKERY, SITE_URL } from "@/data/bakery";

export const metadata: Metadata = {
  title: "Chocolats & Traiteur",
  description:
    "Pains au levain naturel, viennoiseries, pâtisseries, chocolats maison et traiteur artisanal à Cappelle-la-Grande. Contactez La Maison Bernard pour vos commandes.",
  alternates: {
    canonical: `${SITE_URL}/chocolats-traiteur`,
  },
};

const CATEGORIES = [
  {
    title: "Pains & viennoiseries",
    description:
      "Large gamme de pains dont pains au levain naturel et baguette de tradition. Croissants, pains au chocolat et brioches cuits à la boutique.",
  },
  {
    title: "Pâtisseries",
    description:
      "Créations modernes et traditionnelles (millefeuille, merveilleux). Gâteaux d'anniversaire et bûches de Noël disponibles sur commande.",
  },
  {
    title: "Chocolats maison",
    description:
      "Chocolats fabriqués maison à l'atelier, notamment pour les fêtes de fin d'année et les occasions à partager.",
  },
  {
    title: "Traiteur artisanal & snacking",
    description:
      "Sandwichs et salades composées au quotidien, ainsi qu'une offre traiteur sur demande pour vos repas et réceptions.",
  },
];

export default function ChocolatsTraiteurPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-16">
      {/* Bloc 1 : En-tête */}
      <header>
        <p className="text-xs font-semibold tracking-[0.14em] text-copper uppercase">
          Boutique &amp; commandes
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-espresso sm:text-5xl">
          Chocolats &amp; Traiteur
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          Retrouvez en boutique nos pains au levain naturel, viennoiseries,
          pâtisseries, chocolats maison et nos propositions traiteur sur
          commande.
        </p>
      </header>

      {/* Bloc 2 : Catégories vérifiées */}
      <section className="mt-10 grid gap-5 sm:grid-cols-2">
        {CATEGORIES.map((cat) => (
          <article key={cat.title} className="atelier-card rounded-2xl p-6">
            <h2 className="font-display text-2xl font-semibold text-espresso">
              {cat.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {cat.description}
            </p>
          </article>
        ))}
      </section>

      {/* Bloc 3 : Commande & devis */}
      <section className="mt-10 rounded-2xl bg-espresso p-6 text-porcelain sm:p-8">
        <p className="text-xs font-semibold tracking-[0.14em] text-[#E5B896] uppercase">
          Commandes &amp; renseignements
        </p>
        <h2 className="mt-2 font-display text-3xl font-semibold">
          Un projet traiteur ou une commande ?
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-porcelain/80">
          Gâteau d&apos;anniversaire, bûche, chocolats ou besoin traiteur :
          écrivez-nous ou appelez la boutique pour échanger sur votre demande.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={BAKERY.emailHref}
            className="inline-flex items-center gap-2 rounded-full bg-copper px-5 py-2.5 text-sm font-semibold text-chalk transition-colors hover:bg-copper-dark"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Écrire un e-mail</span>
          </a>
          <a
            href={BAKERY.phoneHref}
            className="inline-flex items-center gap-2 rounded-full border border-porcelain/25 bg-porcelain/10 px-5 py-2.5 text-sm font-semibold text-porcelain transition-colors hover:bg-porcelain/20"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{BAKERY.phoneDisplay}</span>
          </a>
        </div>
      </section>
    </div>
  );
}
