#!/usr/bin/env bash
set -euo pipefail

[[ -f package.json && -d src ]] || {
  echo "Run this script from your Astro frontend/ directory."
  exit 1
}

BACKUP="backup-sectors-i18n-$(date +%Y%m%d-%H%M%S)"
mkdir -p "$BACKUP"
[[ ! -d src/components/sections/secteurs ]] || cp -a src/components/sections/secteurs "$BACKUP/"
echo "Original sector components backed up to $BACKUP/"

mkdir -p src/data src/components/sections/secteurs src/pages/'[lang]'/secteurs src/pages/'[lang]'/sectors

cat > src/data/sectors.ts <<'EOF'
export type SectorLocale = "fr" | "en" | "ar";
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
EOF

cat > src/components/sections/secteurs/SectorPage.astro <<'EOF'
---
import MainLayout from "../../../layouts/MainLayout.astro";
import Navbar from "../../layout/Navbar.astro";
import Footer from "../../layout/Footer.astro";
import AdminSecPub from "./AdminSecPub.astro";
import Aeroports from "./Aeroports.astro";
import EnergOilGas from "./EnergOilGas.astro";
import HotelSant from "./HotelSant.astro";
import Industrie from "./Industrie.astro";
import LieuxPubTert from "./LieuxPubTert.astro";
import PortLogis from "./PortLogis.astro";
import Transport from "./Transport.astro";
import { sectors, type SectorLocale } from "../../../data/sectors";

const components = {
  "administration-services-publics": AdminSecPub,
  aeroports: Aeroports,
  "energie-oil-gas": EnergOilGas,
  "hotellerie-sante": HotelSant,
  industrie: Industrie,
  "lieux-publics-tertiaire": LieuxPubTert,
  "ports-logistique": PortLogis,
  "transport-mobilite": Transport,
};

const { lang, slug } = Astro.props as { lang: SectorLocale; slug: string };
const copy = sectors[slug]?.[lang];
const Visual = components[slug as keyof typeof components];
const rtl = lang === "ar";
const contactPath = lang === "fr" ? "/fr/contact" : "/fr/contact";
const switchPaths = {
  fr: `/fr/secteurs/${slug}`,
  en: `/en/sectors/${slug}`,
  ar: `/ar/sectors/${slug}`,
};
---
{copy && Visual && (
  <MainLayout title={`${copy.name} | DZ IT`} description={copy.intro}>
    <Navbar />
    <main class="sector-page" lang={lang} dir={rtl ? "rtl" : "ltr"}>
      <section class="sector-copy">
        <div class="copy-inner">
          <nav class="breadcrumb">
            <a href={`/${lang}`}>{lang === "fr" ? "Accueil" : lang === "en" ? "Home" : "الرئيسية"}</a>
            <span>/</span>
            {lang === "fr" ? "Secteurs" : lang === "en" ? "Sectors" : "القطاعات"}
          </nav>
          <p class="eyebrow">{copy.eyebrow}</p>
          <p class="overline">{copy.name}</p>
          <h1>{copy.title} <span>{copy.accent}</span></h1>
          <p class="intro">{copy.intro}</p>
          <div class="features">
            {copy.features.map((feature, index) => (
              <article><b>{String(index + 1).padStart(2, "0")}</b><div><h2>{feature.title}</h2><p>{feature.description}</p></div></article>
            ))}
          </div>
          <a href={contactPath} class="cta">{copy.cta}<span>↗</span></a>
        </div>
      </section>

      <section class="sector-visual" aria-label={copy.name}>
        <Visual />
      </section>

      <nav class="language-switcher" aria-label="Language selector">
        <a href={switchPaths.fr} lang="fr" aria-current={lang === "fr" ? "page" : undefined}>FR</a>
        <a href={switchPaths.en} lang="en" aria-current={lang === "en" ? "page" : undefined}>EN</a>
        <a href={switchPaths.ar} lang="ar" aria-current={lang === "ar" ? "page" : undefined}>AR</a>
      </nav>
    </main>
    <Footer />
  </MainLayout>
)}

<style>
  .sector-page{--green:#008b69;--dark:#173a30;color:#173a30;background:#fff}
  .sector-copy{max-width:1450px;margin:auto;padding:145px 5% 70px}
  .copy-inner{max-width:900px}
  .breadcrumb{display:flex;gap:12px;margin-bottom:40px;color:#829087;font-size:13px}
  .breadcrumb a{color:inherit;text-decoration:none}
  .eyebrow{color:#008b69;font-size:10px;font-weight:800;letter-spacing:2px;margin:0}
  .overline{display:block;margin-top:38px;color:#96a49b;font-size:10px;font-weight:800;letter-spacing:2px}
  h1{font-size:clamp(40px,5vw,65px);line-height:1.08;letter-spacing:-2px;margin:18px 0 25px;font-weight:700}
  h1 span{display:block;color:#008b69}
  .intro{color:#718078;font-size:16px;line-height:1.9;max-width:760px}
  .features{display:grid;grid-template-columns:repeat(3,1fr);gap:25px;margin-top:42px}
  .features article{display:flex;gap:15px;align-items:flex-start}
  .features article>b{color:#009574;font-size:12px}
  .features h2{font-size:14px;margin:0 0 7px}
  .features p{font-size:12px;color:#829087;margin:0;line-height:1.7}
  .cta{display:inline-flex;gap:25px;margin-top:35px;padding-bottom:10px;border-bottom:2px solid #009574;color:#008565;text-decoration:none;font-size:13px;font-weight:800}
  .sector-visual :global(.sector){display:block!important;max-width:1450px!important;margin:0 auto!important;padding:0 5% 80px!important}
  .sector-visual :global(.sector > .content){display:none!important}
  .sector-visual :global(.sector > .visual){width:100%;min-height:510px}
  .language-switcher{display:flex;justify-content:center;gap:12px;padding:20px;background:#f5f8f7}
  .language-switcher a{padding:8px 13px;color:#536563;text-decoration:none;font-size:12px;font-weight:700}
  .language-switcher a[aria-current="page"]{color:#087d68;background:#e2f2ed}
  [dir="rtl"] .copy-inner{text-align:right}
  [dir="rtl"] .features article{flex-direction:row}
  @media(max-width:900px){.features{grid-template-columns:1fr}.sector-copy{padding-top:110px}}
  @media(max-width:550px){.sector-copy{padding-inline:20px}.sector-visual :global(.sector){padding-inline:20px!important}.sector-visual :global(.sector > .visual){min-height:350px}}
</style>
EOF

cat > 'src/pages/[lang]/secteurs/[slug].astro' <<'EOF'
---
import SectorPage from "../../../components/sections/secteurs/SectorPage.astro";
import { sectors } from "../../../data/sectors";

export function getStaticPaths() {
  return Object.keys(sectors).map((slug) => ({
    params: { lang: "fr", slug },
    props: { lang: "fr", slug },
  }));
}

const { lang, slug } = Astro.props;
---
<SectorPage lang={lang} slug={slug} />
EOF

cat > 'src/pages/[lang]/sectors/[slug].astro' <<'EOF'
---
import SectorPage from "../../../components/sections/secteurs/SectorPage.astro";
import { sectors } from "../../../data/sectors";

export function getStaticPaths() {
  return (["en", "ar"] as const).flatMap((lang) =>
    Object.keys(sectors).map((slug) => ({
      params: { lang, slug },
      props: { lang, slug },
    }))
  );
}

const { lang, slug } = Astro.props;
---
<SectorPage lang={lang} slug={slug} />
EOF

# Back up and remove the former French-only dynamic route if it exists.
if [[ -f 'src/pages/fr/secteurs/[slug].astro' ]]; then
  mkdir -p "$BACKUP/old-routes"
  cp 'src/pages/fr/secteurs/[slug].astro' "$BACKUP/old-routes/"
  rm 'src/pages/fr/secteurs/[slug].astro'
fi

echo
echo "Created 24 translated sector pages:"
echo "  /fr/secteurs/<slug>"
echo "  /en/sectors/<slug>"
echo "  /ar/sectors/<slug>"
echo
echo "The original eight visual illustrations are reused and preserved."
echo "Navbar, Footer and language switcher are included."
echo "Original components are backed up in: $BACKUP"
echo
echo "Run: npm run build"
