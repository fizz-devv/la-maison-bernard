export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://la-maison-bernard.vercel.app";

export interface OpeningHour {
  day: string;
  schemaDay: string;
  hours: string;
  opens?: string;
  closes?: string;
  closed?: boolean;
}

export const BAKERY = {
  name: "La Maison Bernard",
  subtitle: "Boulangerie · Pâtisserie · Chocolaterie & Traiteur",
  tagline: "Pains au levain naturel, pâtisseries et chocolats maison.",
  founders: "Lucas & Aline",
  openedLabel: "11 octobre 2023",
  openedShort: "Octobre 2023",
  street: "63 rue du Kroemmenhouck",
  postalCode: "59180",
  city: "Cappelle-la-Grande",
  department: "Nord (59)",
  region: "Hauts-de-France",
  geo: {
    latitude: 51.0000964,
    longitude: 2.3550416,
  },
  phoneDisplay: "03 28 24 59 09",
  phoneHref: "tel:0328245909",
  phoneSchema: "+33328245909",
  email: "BoulangerieMaisonBernard@gmail.com",
  emailHref: "mailto:BoulangerieMaisonBernard@gmail.com",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=La+Maison+Bernard+63+rue+du+Kroemmenhouck+59180+Cappelle-la-Grande",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=63+rue+du+Kroemmenhouck+59180+Cappelle-la-Grande",
  rating: {
    value: "4,7",
    schemaValue: 4.7,
    count: 250,
  },
  social: {
    facebook: "",
    instagram: "",
  },
  legal: {
    denomination: "LA MAISON BERNARD",
    forme: "SARL au capital de 10 000 €",
    siren: "978 777 381",
    siretSiege: "978 777 381 00010",
    siretSecondaire: "978 777 381 00028",
    tva: "FR50 978 777 381",
    dirigeants: "Lucas Bernard Lagneau & Aline Emma Jocelyne Decock",
    rcs: "RCS Dunkerque",
  },
  openingHours: [
    { day: "Lundi", schemaDay: "Monday", hours: "06h00 – 19h00", opens: "06:00", closes: "19:00" },
    { day: "Mardi", schemaDay: "Tuesday", hours: "06h00 – 19h00", opens: "06:00", closes: "19:00" },
    { day: "Mercredi", schemaDay: "Wednesday", hours: "06h00 – 19h00", opens: "06:00", closes: "19:00" },
    { day: "Jeudi", schemaDay: "Thursday", hours: "06h00 – 19h00", opens: "06:00", closes: "19:00" },
    { day: "Vendredi", schemaDay: "Friday", hours: "06h00 – 19h00", opens: "06:00", closes: "19:00" },
    { day: "Samedi", schemaDay: "Saturday", hours: "06h30 – 19h00", opens: "06:30", closes: "19:00" },
    { day: "Dimanche", schemaDay: "Sunday", hours: "07h00 – 12h30", opens: "07:00", closes: "12:30" },
  ] as OpeningHour[],
  secondLocation: {
    name: "Les Halles des Sœurs Blanches",
    street: "3 Cours François Bart",
    postalCode: "59140",
    city: "Dunkerque",
    description: "Boulangerie, pâtisserie fine et sandwicherie.",
    mapsDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Les+Halles+des+Soeurs+Blanches+3+Cours+Francois+Bart+59140+Dunkerque",
    hours: [
      { day: "Lundi", hours: "Fermé", closed: true },
      { day: "Mardi", hours: "10h00 – 19h00" },
      { day: "Mercredi", hours: "08h00 – 19h00" },
      { day: "Jeudi", hours: "10h00 – 19h00" },
      { day: "Vendredi", hours: "10h00 – 19h00" },
      { day: "Samedi", hours: "08h00 – 19h00" },
      { day: "Dimanche", hours: "09h00 – 14h00" },
    ],
  },
  practical: {
    payments: [
      "Carte bancaire & sans contact",
      "Chèque Déjeuner",
      "Carte déjeuner Up",
      "Chèque de Services",
    ],
    transit: "Arrêt de bus à proximité immédiate (lignes 15, C6 et N2).",
    parking: "Stationnement et places adaptées à proximité de la boutique.",
    accessibility:
      "Entrée avec 1 marche montante (largeur de porte ≥ 80 cm) et bouton d'appel.",
  },
  specialties: [
    {
      title: "Pains & viennoiseries",
      summary:
        "Pains au levain naturel, baguette de tradition, croissants, pains au chocolat et brioches préparés à l'atelier.",
    },
    {
      title: "Pâtisseries & chocolats",
      summary:
        "Pâtisseries modernes et traditionnelles (millefeuille, merveilleux, commandes d'événements) et chocolats maison.",
    },
    {
      title: "Traiteur artisanal",
      summary:
        "Sandwichs, salades composées et propositions traiteur sur demande pour vos pauses déjeuner et réceptions.",
    },
  ],
};

export function getFullAddress(): string {
  return `${BAKERY.street}, ${BAKERY.postalCode} ${BAKERY.city}`;
}
