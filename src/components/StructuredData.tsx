import { BAKERY, SITE_URL } from "@/data/bakery";

export function StructuredData() {
  const openingHoursSpecification = BAKERY.openingHours
    .filter((item) => !item.closed && item.opens && item.closes)
    .map((item) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: item.schemaDay,
      opens: item.opens,
      closes: item.closes,
    }));

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Bakery",
    name: BAKERY.name,
    description:
      "Boulangerie, pâtisserie, chocolaterie et traiteur artisanal à Cappelle-la-Grande (59180) : pains au levain naturel, viennoiseries, pâtisseries et chocolats maison.",
    url: SITE_URL,
    image: `${SITE_URL}/images/vitrine-boulangerie.jpg`,
    telephone: BAKERY.phoneSchema,
    email: BAKERY.email,
    hasMap: BAKERY.mapsUrl,
    foundingDate: "2023-10-11",
    address: {
      "@type": "PostalAddress",
      streetAddress: BAKERY.street,
      postalCode: BAKERY.postalCode,
      addressLocality: BAKERY.city,
      addressRegion: BAKERY.region,
      addressCountry: "FR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BAKERY.geo.latitude,
      longitude: BAKERY.geo.longitude,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: BAKERY.rating.schemaValue,
      reviewCount: BAKERY.rating.count,
      bestRating: 5,
      worstRating: 1,
    },
    openingHoursSpecification,
    paymentAccepted: "Carte bancaire, Sans contact, Chèque Déjeuner, Carte Up",
    servesCuisine: "Boulangerie, Pâtisserie, Chocolaterie, Traiteur",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
