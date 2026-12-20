export type HomeSectorSide = "left" | "right";

export type HomeSector = {
  id: string;
  number: string;
  short: string;
  title: string;
  description: string;
  href: string;
  side: HomeSectorSide;
};

export const homeSectors: HomeSector[] = [
  {
    id: "industry",
    number: "01",
    short: "IND",
    title: "Industrie",
    description: "Solutions industrielles et infrastructures critiques.",
    href: "/fr/secteurs/industrie",
    side: "left",
  },
  {
    id: "energy",
    number: "02",
    short: "ENR",
    title: "Énergie & Oil & Gas",
    description: "Infrastructures énergétiques et sites Oil & Gas.",
    href: "/fr/secteurs/energie-oil-gas",
    side: "left",
  },
  {
    id: "ports",
    number: "03",
    short: "LOG",
    title: "Portuaire & logistique",
    description: "Ports, terminaux et plateformes logistiques.",
    href: "/fr/secteurs/ports-logistique",
    side: "left",
  },
  {
    id: "transport",
    number: "04",
    short: "TRP",
    title: "Transport",
    description: "Solutions pour le transport et la mobilité.",
    href: "/fr/secteurs/transport-mobilite",
    side: "left",
  },
  {
    id: "public",
    number: "05",
    short: "ADM",
    title: "Administrations & secteur public",
    description: "Solutions IT, sécurité et sûreté pour les institutions.",
    href: "/fr/secteurs/administration-services-publics",
    side: "right",
  },
  {
    id: "hospitality",
    number: "06",
    short: "H&S",
    title: "Hôtellerie & santé",
    description: "Infrastructures technologiques pour les hôtels et la santé.",
    href: "/fr/secteurs/hotellerie-sante",
    side: "right",
  },
  {
    id: "tertiary",
    number: "07",
    short: "PUB",
    title: "Lieux publics & tertiaire",
    description: "Bâtiments tertiaires, centres commerciaux et espaces publics.",
    href: "/fr/secteurs/lieux-publics-tertiaire",
    side: "right",
  },
  {
    id: "airports",
    number: "08",
    short: "AIR",
    title: "Aéroports",
    description: "Systèmes et infrastructures aéroportuaires.",
    href: "/fr/secteurs/aeroports",
    side: "right",
  },
];

export const homeSectorMarkerPositions: Record<string, { x: number; y: number }> = {
  industry: { x: 35.1, y: 31.4 },
  energy: { x: 21.6, y: 43.6 },
  ports: { x: 9.81, y: 66.21 },
  transport: { x: 45.28, y: 70.67 },
  public: { x: 46.05, y: 50.05 },
  hospitality: { x: 82.36, y: 33.79 },
  tertiary: { x: 65.79, y: 24.97 },
  airports: { x: 87.08, y: 66.21 },
};
