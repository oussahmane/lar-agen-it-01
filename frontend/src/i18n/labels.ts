import type { Locale } from "./config";

export const expertisePageLabels: Record<
  Locale,
  {
    home: string;
    expertise: string;
    capabilities: string;
    applications: string;
    overview: string;
    contact: string;
    ctaTitle: string;
    approachTitle: string;
    environmentsTitle: string;
  }
> = {
  fr: {
    home: "Accueil",
    expertise: "Expertises",
    capabilities: "Nos capacités",
    applications: "Domaines d'application",
    overview: "Aperçu",
    contact: "Contactez-nous",
    ctaTitle: "Construisons une solution adaptée à vos besoins.",
    approachTitle: "Une approche complète, de l'étude à l'intégration.",
    environmentsTitle: "Des solutions adaptées à vos environnements.",
  },
  en: {
    home: "Home",
    expertise: "Expertise",
    capabilities: "Our capabilities",
    applications: "Application areas",
    overview: "Overview",
    contact: "Contact us",
    ctaTitle: "Let's build a solution around your needs.",
    approachTitle: "A complete approach, from design to integration.",
    environmentsTitle: "Solutions adapted to your environments.",
  },
  ar: {
    home: "الرئيسية",
    expertise: "خبراتنا",
    capabilities: "قدراتنا",
    applications: "مجالات التطبيق",
    overview: "نظرة عامة",
    contact: "اتصلوا بنا",
    ctaTitle: "لنبنِ حلاً يناسب احتياجاتكم.",
    approachTitle: "نهج متكامل من الدراسة إلى التنفيذ.",
    environmentsTitle: "حلول تتكيف مع بيئاتكم.",
  },
};

export const sectorPageLabels: Record<
  Locale,
  {
    home: string;
    sectors: string;
  }
> = {
  fr: { home: "Accueil", sectors: "Secteurs" },
  en: { home: "Home", sectors: "Sectors" },
  ar: { home: "الرئيسية", sectors: "القطاعات" },
};
