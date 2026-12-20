import type { Locale } from "../i18n/config";

export type SectorLocale = Locale;
export type SectorCopy = {
  eyebrow: string; name: string; title: string; accent: string; intro: string;
  features: { title: string; description: string }[];
  cta: string;
};

export const sectors: Record<string, Record<SectorLocale, SectorCopy>> = {
  "administration-services-publics": {
    fr: {
      eyebrow: "SECTEURS D'ACTIVITÉ · 01", name: "ADMINISTRATION & SERVICES PUBLICS",
      title: "Des infrastructures publiques", accent: "plus connectées.",
      intro: "Des solutions technologiques pour moderniser les administrations, améliorer les services publics et renforcer la sécurité des infrastructures.",
      features: [
        { title: "Infrastructure informatique", description: "Réseaux, serveurs et systèmes informatiques." },
        { title: "Sécurité des bâtiments", description: "Contrôle d'accès et vidéosurveillance." },
        { title: "Communication", description: "Téléphonie, collaboration et audiovisuel." },
      ], cta: "Discutons de votre projet",
    },
    en: {
      eyebrow: "INDUSTRIES · 01", name: "GOVERNMENT & PUBLIC SERVICES",
      title: "More connected", accent: "public infrastructure.",
      intro: "Technology solutions to modernize public administrations, improve public services and strengthen infrastructure security.",
      features: [
        { title: "IT infrastructure", description: "Networks, servers and information systems." },
        { title: "Building security", description: "Access control and video surveillance." },
        { title: "Communications", description: "Telephony, collaboration and audiovisual systems." },
      ], cta: "Let's discuss your project",
    },
    ar: {
      eyebrow: "القطاعات · 01", name: "الإدارة والخدمات العمومية",
      title: "بنية تحتية عمومية", accent: "أكثر ترابطاً.",
      intro: "حلول تكنولوجية لتحديث الإدارات وتحسين الخدمات العمومية وتعزيز أمن البنى التحتية.",
      features: [
        { title: "البنية التحتية المعلوماتية", description: "الشبكات والخوادم والأنظمة المعلوماتية." },
        { title: "أمن المباني", description: "التحكم في الدخول والمراقبة بالفيديو." },
        { title: "الاتصالات", description: "الاتصالات الهاتفية والتعاون والأنظمة السمعية البصرية." },
      ], cta: "لنتحدث عن مشروعكم",
    },
  },
  "aeroports": {
    fr: {
      eyebrow: "SECTEURS D'ACTIVITÉ · 02", name: "AÉROPORTS & INFRASTRUCTURES AÉROPORTUAIRES",
      title: "Connecter les opérations.", accent: "Sécuriser les flux.",
      intro: "Des systèmes intégrés pour accompagner les opérations aéroportuaires, la communication, la surveillance et la gestion des infrastructures.",
      features: [
        { title: "Réseaux & connectivité", description: "Infrastructures réseau pour les environnements aéroportuaires." },
        { title: "Systèmes de sécurité", description: "Vidéosurveillance et contrôle des accès." },
        { title: "Communication & affichage", description: "Solutions audiovisuelles et systèmes d'information." },
      ], cta: "Parler de votre projet",
    },
    en: {
      eyebrow: "INDUSTRIES · 02", name: "AIRPORTS & AIRPORT INFRASTRUCTURE",
      title: "Connecting operations.", accent: "Securing movement.",
      intro: "Integrated systems supporting airport operations, communications, surveillance and infrastructure management.",
      features: [
        { title: "Networks & connectivity", description: "Network infrastructure for airport environments." },
        { title: "Security systems", description: "Video surveillance and access control." },
        { title: "Communications & display", description: "Audiovisual solutions and information systems." },
      ], cta: "Discuss your project",
    },
    ar: {
      eyebrow: "القطاعات · 02", name: "المطارات والبنية التحتية للمطارات",
      title: "ربط العمليات.", accent: "وتأمين حركة التنقل.",
      intro: "أنظمة متكاملة لدعم عمليات المطارات والاتصالات والمراقبة وإدارة البنية التحتية.",
      features: [
        { title: "الشبكات والاتصال", description: "بنية شبكية مخصصة لبيئات المطارات." },
        { title: "أنظمة الأمن", description: "المراقبة بالفيديو والتحكم في الدخول." },
        { title: "الاتصالات والعرض", description: "حلول سمعية بصرية وأنظمة المعلومات." },
      ], cta: "ناقشوا مشروعكم معنا",
    },
  },
  "energie-oil-gas": {
    fr: {
      eyebrow: "SECTEURS D'ACTIVITÉ · 03", name: "ÉNERGIE, OIL & GAS",
      title: "Des systèmes fiables pour", accent: "les environnements critiques.",
      intro: "Des infrastructures informatiques, de communication et de sécurité adaptées aux installations énergétiques et aux environnements industriels exigeants.",
      features: [
        { title: "Infrastructure réseau", description: "Connectivité et interconnexion des installations." },
        { title: "Sécurité & surveillance", description: "Solutions de contrôle et de supervision." },
        { title: "Systèmes techniques", description: "Communication et infrastructures informatiques." },
      ], cta: "Étudier votre besoin",
    },
    en: {
      eyebrow: "INDUSTRIES · 03", name: "ENERGY, OIL & GAS",
      title: "Reliable systems for", accent: "critical environments.",
      intro: "IT, communications and security infrastructure designed for energy facilities and demanding industrial environments.",
      features: [
        { title: "Network infrastructure", description: "Connectivity and interconnection of facilities." },
        { title: "Security & monitoring", description: "Control and supervision solutions." },
        { title: "Technical systems", description: "Communications and IT infrastructure." },
      ], cta: "Discuss your requirements",
    },
    ar: {
      eyebrow: "القطاعات · 03", name: "الطاقة والنفط والغاز",
      title: "أنظمة موثوقة", accent: "للبيئات الحيوية.",
      intro: "بنى تحتية معلوماتية واتصالات وأمن مصممة للمنشآت الطاقوية والبيئات الصناعية ذات المتطلبات العالية.",
      features: [
        { title: "البنية التحتية للشبكات", description: "الاتصال والربط بين المنشآت." },
        { title: "الأمن والمراقبة", description: "حلول التحكم والإشراف." },
        { title: "الأنظمة التقنية", description: "الاتصالات والبنية التحتية المعلوماتية." },
      ], cta: "ادرسوا احتياجاتكم معنا",
    },
  },
  "hotellerie-sante": {
    fr: {
      eyebrow: "SECTEURS D'ACTIVITÉ · 04", name: "HÔTELLERIE & SANTÉ",
      title: "Des environnements connectés", accent: "au service des personnes.",
      intro: "Des solutions technologiques pour accompagner les établissements hôteliers et de santé dans la gestion de leurs infrastructures, leurs communications et leur sécurité.",
      features: [
        { title: "Connectivité & infrastructure", description: "Réseaux et accès aux services numériques." },
        { title: "Communication & audiovisuel", description: "Téléphonie, affichage et collaboration." },
        { title: "Sécurité des établissements", description: "Surveillance et contrôle des accès." },
      ], cta: "Parler de votre projet",
    },
    en: {
      eyebrow: "INDUSTRIES · 04", name: "HOSPITALITY & HEALTHCARE",
      title: "Connected environments", accent: "designed around people.",
      intro: "Technology solutions supporting hotels and healthcare facilities in managing their infrastructure, communications and security.",
      features: [
        { title: "Connectivity & infrastructure", description: "Networks and access to digital services." },
        { title: "Communications & audiovisual", description: "Telephony, displays and collaboration." },
        { title: "Facility security", description: "Surveillance and access control." },
      ], cta: "Discuss your project",
    },
    ar: {
      eyebrow: "القطاعات · 04", name: "الفندقة والصحة",
      title: "بيئات متصلة", accent: "في خدمة الإنسان.",
      intro: "حلول تكنولوجية لمساعدة المؤسسات الفندقية والصحية على إدارة بنيتها التحتية واتصالاتها وأمنها.",
      features: [
        { title: "الاتصال والبنية التحتية", description: "الشبكات والوصول إلى الخدمات الرقمية." },
        { title: "الاتصالات والأنظمة السمعية البصرية", description: "الهاتف والعرض والتعاون." },
        { title: "أمن المؤسسات", description: "المراقبة والتحكم في الدخول." },
      ], cta: "ناقشوا مشروعكم معنا",
    },
  },
  "industrie": {
    fr: {
      eyebrow: "SECTEURS D'ACTIVITÉ · 05", name: "INDUSTRIE & PRODUCTION",
      title: "Accompagner l'industrie", accent: "dans sa transformation.",
      intro: "Des infrastructures technologiques conçues pour soutenir les environnements de production, améliorer la connectivité et renforcer la sécurité des sites industriels.",
      features: [
        { title: "Réseaux industriels", description: "Connectivité et infrastructures de communication." },
        { title: "Supervision & systèmes", description: "Solutions de supervision des infrastructures." },
        { title: "Sécurité industrielle", description: "Contrôle d'accès et surveillance des installations." },
      ], cta: "Étudier votre projet",
    },
    en: {
      eyebrow: "INDUSTRIES · 05", name: "INDUSTRY & MANUFACTURING",
      title: "Supporting industry", accent: "through its transformation.",
      intro: "Technology infrastructure designed to support production environments, improve connectivity and strengthen the security of industrial sites.",
      features: [
        { title: "Industrial networks", description: "Connectivity and communications infrastructure." },
        { title: "Supervision & systems", description: "Infrastructure monitoring solutions." },
        { title: "Industrial security", description: "Access control and facility surveillance." },
      ], cta: "Discuss your project",
    },
    ar: {
      eyebrow: "القطاعات · 05", name: "الصناعة والإنتاج",
      title: "مرافقة القطاع الصناعي", accent: "في مسار التحول.",
      intro: "بنى تحتية تكنولوجية لدعم بيئات الإنتاج وتحسين الاتصال وتعزيز أمن المواقع الصناعية.",
      features: [
        { title: "الشبكات الصناعية", description: "الاتصال وبنى الاتصالات التحتية." },
        { title: "الإشراف والأنظمة", description: "حلول مراقبة البنى التحتية." },
        { title: "الأمن الصناعي", description: "التحكم في الدخول ومراقبة المنشآت." },
      ], cta: "ادرسوا مشروعكم معنا",
    },
  },
  "lieux-publics-tertiaire": {
    fr: {
      eyebrow: "SECTEURS D'ACTIVITÉ · 06", name: "LIEUX PUBLICS & SECTEUR TERTIAIRE",
      title: "Des espaces intelligents", accent: "et sécurisés.",
      intro: "Des solutions intégrées pour les espaces accueillant du public, les bureaux et les environnements tertiaires.",
      features: [
        { title: "Gestion des accès", description: "Contrôle d'accès et gestion des entrées." },
        { title: "Communication & affichage", description: "Solutions audiovisuelles et affichage dynamique." },
        { title: "Protection des espaces", description: "Vidéosurveillance et systèmes de sécurité." },
      ], cta: "Échanger avec notre équipe",
    },
    en: {
      eyebrow: "INDUSTRIES · 06", name: "PUBLIC SPACES & COMMERCIAL BUILDINGS",
      title: "Smarter spaces", accent: "with integrated security.",
      intro: "Integrated solutions for public venues, offices and commercial environments.",
      features: [
        { title: "Access management", description: "Access control and entrance management." },
        { title: "Communications & display", description: "Audiovisual solutions and digital signage." },
        { title: "Space protection", description: "Video surveillance and security systems." },
      ], cta: "Talk to our team",
    },
    ar: {
      eyebrow: "القطاعات · 06", name: "الأماكن العامة والقطاع الخدماتي",
      title: "فضاءات ذكية", accent: "وآمنة.",
      intro: "حلول متكاملة للفضاءات المفتوحة للجمهور والمكاتب والبيئات المهنية والخدماتية.",
      features: [
        { title: "إدارة الدخول", description: "التحكم في الدخول وإدارة المداخل." },
        { title: "الاتصالات والعرض", description: "حلول سمعية بصرية وشاشات العرض الرقمية." },
        { title: "حماية الفضاءات", description: "المراقبة بالفيديو وأنظمة الأمن." },
      ], cta: "تواصلوا مع فريقنا",
    },
  },
  "ports-logistique": {
    fr: {
      eyebrow: "SECTEURS D'ACTIVITÉ · 07", name: "PORTS & LOGISTIQUE",
      title: "Connecter les plateformes", accent: "logistiques.",
      intro: "Des solutions technologiques pour les ports, plateformes logistiques et zones de stockage : connectivité, surveillance et communication.",
      features: [
        { title: "Réseaux & infrastructure", description: "Connectivité des installations et des opérations." },
        { title: "Surveillance des sites", description: "Vidéosurveillance et contrôle des accès." },
        { title: "Communication", description: "Solutions de téléphonie et systèmes audiovisuels." },
      ], cta: "Parler de votre projet",
    },
    en: {
      eyebrow: "INDUSTRIES · 07", name: "PORTS & LOGISTICS",
      title: "Connecting logistics", accent: "and port facilities.",
      intro: "Technology solutions for ports, logistics platforms and storage areas, covering connectivity, surveillance and communications.",
      features: [
        { title: "Networks & infrastructure", description: "Connectivity for facilities and operations." },
        { title: "Site surveillance", description: "Video surveillance and access control." },
        { title: "Communications", description: "Telephony solutions and audiovisual systems." },
      ], cta: "Discuss your project",
    },
    ar: {
      eyebrow: "القطاعات · 07", name: "الموانئ والخدمات اللوجستية",
      title: "ربط المنصات", accent: "اللوجستية.",
      intro: "حلول تكنولوجية للموانئ والمنصات اللوجستية ومناطق التخزين، تشمل الاتصال والمراقبة والاتصالات.",
      features: [
        { title: "الشبكات والبنية التحتية", description: "الاتصال بالمنشآت والعمليات." },
        { title: "مراقبة المواقع", description: "المراقبة بالفيديو والتحكم في الدخول." },
        { title: "الاتصالات", description: "حلول الهاتف والأنظمة السمعية البصرية." },
      ], cta: "ناقشوا مشروعكم معنا",
    },
  },
  "transport-mobilite": {
    fr: {
      eyebrow: "SECTEURS D'ACTIVITÉ · 08", name: "TRANSPORT & MOBILITÉ",
      title: "Des infrastructures connectées", accent: "pour la mobilité.",
      intro: "Des solutions informatiques, de communication et de sécurité pour accompagner les infrastructures de transport et les environnements de mobilité.",
      features: [
        { title: "Connectivité & réseaux", description: "Infrastructure réseau pour les sites et équipements." },
        { title: "Surveillance & contrôle", description: "Systèmes de sécurité et gestion des accès." },
        { title: "Information & communication", description: "Affichage et systèmes audiovisuels." },
      ], cta: "Discutons de votre projet",
    },
    en: {
      eyebrow: "INDUSTRIES · 08", name: "TRANSPORT & MOBILITY",
      title: "Connected infrastructure", accent: "for modern mobility.",
      intro: "IT, communications and security solutions supporting transport infrastructure and mobility environments.",
      features: [
        { title: "Connectivity & networks", description: "Network infrastructure for sites and equipment." },
        { title: "Surveillance & control", description: "Security systems and access management." },
        { title: "Information & communications", description: "Digital displays and audiovisual systems." },
      ], cta: "Let's discuss your project",
    },
    ar: {
      eyebrow: "القطاعات · 08", name: "النقل والتنقل",
      title: "بنية تحتية متصلة", accent: "من أجل التنقل.",
      intro: "حلول معلوماتية واتصالات وأمن لدعم البنية التحتية للنقل وبيئات التنقل.",
      features: [
        { title: "الاتصال والشبكات", description: "بنية شبكية للمواقع والتجهيزات." },
        { title: "المراقبة والتحكم", description: "أنظمة الأمن وإدارة الدخول." },
        { title: "المعلومات والاتصالات", description: "شاشات العرض والأنظمة السمعية البصرية." },
      ], cta: "لنتحدث عن مشروعكم",
    },
  },
};
