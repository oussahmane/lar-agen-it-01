
export interface Service {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  image: string;
  overview: string;
  capabilities: {
    title: string;
    description: string;
  }[];
  benefits: string[];
  keywords: string[];
}

export const services: Service[] = [
  {
    slug: "solutions-it",
    number: "01",
    title: "Solutions IT",
    shortTitle: "Solutions IT",
    subtitle: "Des solutions informatiques adaptées aux enjeux de votre entreprise.",
    description:
      "DZ IT accompagne les organisations dans leurs besoins informatiques à travers des solutions adaptées à leurs environnements professionnels.",
    image: "/images/services/solutions-it.webp",
    overview:
      "Les systèmes informatiques occupent une place essentielle dans le fonctionnement des entreprises. DZ IT propose une approche orientée vers les besoins de chaque organisation, en tenant compte de son environnement technique et de ses objectifs.",
    capabilities: [
      {
        title: "Infrastructures réseau",
        description:
          "Des solutions réseau destinées à connecter les utilisateurs, les équipements et les différents environnements de travail.",
      },
      {
        title: "Stockage des données",
        description:
          "Des solutions de stockage adaptées aux besoins de conservation, d'organisation et d'accès aux données.",
      },
      {
        title: "Cybersécurité",
        description:
          "Des solutions techniques contribuant à renforcer la protection des systèmes et des environnements informatiques.",
      },
      {
        title: "Support technique",
        description:
          "Un accompagnement technique pour les besoins liés aux équipements et aux environnements informatiques.",
      },
    ],
    benefits: [
      "Une approche adaptée à votre environnement informatique.",
      "Une vision globale de vos besoins technologiques.",
      "Des solutions pensées pour les usages professionnels.",
    ],
    keywords: ["IT", "Informatique", "Réseaux", "Cybersécurité"],
  },
  {
    slug: "telephonie-collaboration",
    number: "02",
    title: "Téléphonie & Collaboration",
    shortTitle: "Téléphonie & Collaboration",
    subtitle: "Faciliter les échanges et la collaboration au sein de votre organisation.",
    description:
      "Des solutions de communication et de collaboration adaptées aux environnements professionnels.",
    image: "/images/services/telephonie-collaboration.webp",
    overview:
      "La communication joue un rôle central dans les activités professionnelles. Les outils de téléphonie et de collaboration permettent aux équipes, aux services et aux interlocuteurs de communiquer dans de bonnes conditions.",
    capabilities: [
      {
        title: "Téléphonie professionnelle",
        description:
          "Des environnements de téléphonie adaptés aux besoins de communication des entreprises.",
      },
      {
        title: "Communication unifiée",
        description:
          "Des solutions visant à faciliter les échanges entre les collaborateurs et les différents services.",
      },
      {
        title: "Collaboration",
        description:
          "Des outils et équipements destinés à accompagner les réunions et les échanges professionnels.",
      },
    ],
    benefits: [
      "Des communications adaptées aux usages de l'entreprise.",
      "Une meilleure cohérence des outils de communication.",
      "Des environnements de travail connectés.",
    ],
    keywords: ["Téléphonie", "Communication", "Collaboration"],
  },
  {
    slug: "equipements",
    number: "03",
    title: "Équipements informatiques",
    shortTitle: "Équipements",
    subtitle: "Les équipements nécessaires au fonctionnement de votre environnement IT.",
    description:
      "Des équipements informatiques et techniques sélectionnés selon les besoins des environnements professionnels.",
    image: "/images/services/equipements.webp",
    overview:
      "Le choix des équipements constitue une étape importante dans la mise en place d'un environnement informatique cohérent. Les besoins varient selon les usages, les infrastructures et les contraintes de chaque organisation.",
    capabilities: [
      {
        title: "Équipements informatiques",
        description:
          "Des équipements destinés aux postes de travail et aux environnements informatiques professionnels.",
      },
      {
        title: "Équipements réseau",
        description:
          "Des composants et équipements nécessaires à la mise en place des infrastructures réseau.",
      },
      {
        title: "Équipements techniques",
        description:
          "Des équipements destinés à compléter les installations et infrastructures techniques.",
      },
    ],
    benefits: [
      "Une sélection orientée vers les besoins réels.",
      "Une cohérence avec l'infrastructure existante.",
      "Une approche adaptée aux usages professionnels.",
    ],
    keywords: ["Équipements", "Matériel", "Technologie"],
  },
  {
    slug: "infrastructure",
    number: "04",
    title: "Infrastructure IT",
    shortTitle: "Infrastructure IT",
    subtitle: "Concevoir et intégrer des infrastructures techniques cohérentes.",
    description:
      "DZ IT intervient dans l'installation et l'intégration d'infrastructures CFA, notamment les infrastructures IT et les systèmes de sécurité.",
    image: "/images/services/infrastructure.webp",
    overview:
      "Une infrastructure technique constitue le socle des systèmes informatiques et des installations d'une organisation. Sa conception et son intégration doivent tenir compte des équipements, des réseaux et des contraintes du site.",
    capabilities: [
      {
        title: "Infrastructure réseau",
        description:
          "Des infrastructures destinées à assurer la connectivité entre les équipements et les espaces de travail.",
      },
      {
        title: "Câblage et intégration",
        description:
          "Des installations techniques et leur intégration dans l'environnement du bâtiment.",
      },
      {
        title: "Infrastructure informatique",
        description:
          "Des composants et installations nécessaires au fonctionnement des systèmes informatiques.",
      },
      {
        title: "Infrastructure CFA",
        description:
          "Des infrastructures de courants faibles intégrant notamment les réseaux IT et les systèmes de sécurité.",
      },
    ],
    benefits: [
      "Une vision globale de l'environnement technique.",
      "Une intégration cohérente des installations.",
      "Des infrastructures adaptées aux contraintes du site.",
    ],
    keywords: ["Infrastructure", "Réseaux", "Câblage", "CFA"],
  },
  {
    slug: "systemes-securite",
    number: "05",
    title: "Systèmes de sécurité",
    shortTitle: "Systèmes de sécurité",
    subtitle: "Des systèmes techniques pour répondre aux besoins de sécurité de vos installations.",
    description:
      "Des solutions de sécurité destinées aux environnements professionnels et aux infrastructures techniques.",
    image: "/images/services/systemes-securite.webp",
    overview:
      "La sécurité des installations professionnelles repose sur des systèmes techniques adaptés aux caractéristiques de chaque site. Les besoins peuvent concerner la détection, la surveillance, le contrôle des accès et la diffusion sonore.",
    capabilities: [
      {
        title: "Vidéosurveillance",
        description:
          "Des systèmes de vidéosurveillance pour observer et superviser les espaces concernés.",
      },
      {
        title: "Détection incendie",
        description:
          "Des systèmes techniques destinés à la détection et au signalement des situations d'incendie.",
      },
      {
        title: "Détection d'intrusion",
        description:
          "Des dispositifs destinés à détecter les intrusions dans les espaces protégés.",
      },
      {
        title: "Contrôle d'accès",
        description:
          "Des solutions permettant de gérer et contrôler les accès aux espaces professionnels.",
      },
      {
        title: "Sonorisation",
        description:
          "Des systèmes de diffusion sonore adaptés aux besoins des installations.",
      },
    ],
    benefits: [
      "Des solutions adaptées aux caractéristiques du site.",
      "Une intégration dans l'environnement technique.",
      "Une approche couvrant plusieurs besoins de sécurité.",
    ],
    keywords: ["Sécurité", "Vidéosurveillance", "Incendie", "Contrôle d'accès"],
  },
  {
    slug: "affichage",
    number: "06",
    title: "Solutions d'affichage",
    shortTitle: "Affichage",
    subtitle: "Des solutions d'affichage adaptées aux espaces professionnels.",
    description:
      "Des équipements et solutions d'affichage destinés aux environnements professionnels.",
    image: "/images/services/affichage.webp",
    overview:
      "Les solutions d'affichage répondent à différents usages dans les espaces professionnels : information, communication visuelle, présentation et diffusion de contenus.",
    capabilities: [
      {
        title: "Affichage professionnel",
        description:
          "Des équipements d'affichage destinés aux espaces de travail et aux environnements professionnels.",
      },
      {
        title: "Affichage dynamique",
        description:
          "Des solutions permettant de diffuser des contenus visuels sur des écrans adaptés.",
      },
      {
        title: "Équipements de présentation",
        description:
          "Des équipements destinés aux salles de réunion, aux espaces de présentation et aux environnements collectifs.",
      },
    ],
    benefits: [
      "Des équipements adaptés à l'espace et à l'usage.",
      "Une communication visuelle claire.",
      "Des solutions intégrées à l'environnement professionnel.",
    ],
    keywords: ["Affichage", "Écrans", "Communication visuelle"],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
