#!/usr/bin/env bash
set -euo pipefail

# Execute from the Astro frontend/ directory.
[[ -f package.json && -d src ]] || {
  echo "Run this script from your Astro frontend/ directory."
  exit 1
}

BACKUP="backup-expertise-$(date +%Y%m%d-%H%M%S)"
mkdir -p "$BACKUP"
if [[ -d src/components/sections/expertise ]]; then
  cp -a src/components/sections/expertise "$BACKUP/"
  echo "Old expertise components backed up to: $BACKUP/"
fi

# Remove the old French-only dynamic route after backing it up.
# It overlaps with the new [lang] route.
if [[ -f 'src/pages/fr/expertises/[slug].astro' ]]; then
  mkdir -p "$BACKUP/old-routes"
  cp 'src/pages/fr/expertises/[slug].astro' "$BACKUP/old-routes/"
  rm 'src/pages/fr/expertises/[slug].astro'
fi

mkdir -p src/data 'src/pages/[lang]/expertises'

cat > src/data/expertises.ts <<'EOF'
export type Locale = "fr" | "en" | "ar";
type Category = "itnetcs" | "infracfa" | "secsur" | "sbsaf";
type Copy = { title: string; subtitle: string; description: string; features: string[]; uses: string[] };
type Entry = { category: Category; fr: Copy; en: Copy; ar: Copy };

export const categories: Record<Locale, Record<Category, string>> = {
  fr: { itnetcs: "IT, réseaux & cybersécurité", infracfa: "Infrastructures CFA", secsur: "Sécurité & sûreté", sbsaf: "Smart Building & Safety" },
  en: { itnetcs: "IT, Networks & Cybersecurity", infracfa: "Low-current infrastructures", secsur: "Security & Safety", sbsaf: "Smart Building & Safety" },
  ar: { itnetcs: "تكنولوجيا المعلومات والشبكات والأمن السيبراني", infracfa: "البنية التحتية للتيار الضعيف", secsur: "الأمن والسلامة", sbsaf: "المباني الذكية والسلامة" },
};

const common = {
  fr: {
    features: ["Étude et analyse des besoins", "Conception et architecture de la solution", "Intégration des équipements et systèmes", "Mise en service et tests", "Accompagnement et évolution"],
    uses: ["Bâtiments professionnels", "Sites industriels", "Organisations publiques et privées"],
  },
  en: {
    features: ["Requirements assessment", "Solution design and architecture", "Equipment and system integration", "Commissioning and testing", "Support and future development"],
    uses: ["Commercial buildings", "Industrial sites", "Public and private organizations"],
  },
  ar: {
    features: ["دراسة وتحليل الاحتياجات", "تصميم وهندسة الحل", "دمج المعدات والأنظمة", "التشغيل والاختبار", "المرافقة والتطوير المستقبلي"],
    uses: ["المباني المهنية", "المواقع الصناعية", "المؤسسات العامة والخاصة"],
  },
};

function entry(category: Category, fr: [string, string, string], en: [string, string, string], ar: [string, string, string]): Entry {
  return {
    category,
    fr: { title: fr[0], subtitle: fr[1], description: fr[2], ...common.fr },
    en: { title: en[0], subtitle: en[1], description: en[2], ...common.en },
    ar: { title: ar[0], subtitle: ar[1], description: ar[2], ...common.ar },
  };
}

export const expertises: Record<string, Entry> = {
  "reseaux-entreprise": entry("itnetcs",
    ["Réseaux d'entreprise", "Des réseaux fiables, performants et évolutifs", "Conception et intégration d'infrastructures réseau pour connecter les utilisateurs, les applications et les différents sites de votre organisation."],
    ["Enterprise Networks", "Reliable, high-performance and scalable networks", "Design and integration of network infrastructure connecting users, applications and locations across your organization."],
    ["شبكات المؤسسات", "شبكات موثوقة وعالية الأداء وقابلة للتوسع", "تصميم ودمج البنية التحتية للشبكات لربط المستخدمين والتطبيقات ومختلف مواقع مؤسستكم."]),
  "data-center": entry("itnetcs",
    ["Data Center", "Des infrastructures informatiques robustes et disponibles", "Conception et intégration d'environnements de centres de données pour héberger, connecter et exploiter les systèmes informatiques."],
    ["Data Center", "Resilient and available IT infrastructure", "Design and integration of data center environments to host, connect and operate IT systems."],
    ["مراكز البيانات", "بنية تحتية معلوماتية قوية ومتاحة", "تصميم ودمج بيئات مراكز البيانات لاستضافة الأنظمة المعلوماتية وربطها وتشغيلها."]),
  "systemes-cloud": entry("itnetcs",
    ["Systèmes & Cloud", "Des environnements IT maîtrisés et connectés", "Intégration et modernisation des systèmes informatiques, des plateformes de virtualisation et des environnements cloud."],
    ["Systems & Cloud", "Managed and connected IT environments", "Integration and modernization of IT systems, virtualization platforms and cloud environments."],
    ["الأنظمة والحوسبة السحابية", "بيئات معلوماتية متكاملة ومترابطة", "دمج وتحديث الأنظمة المعلوماتية ومنصات الافتراضية والبيئات السحابية."]),
  "cybersecurite": entry("itnetcs",
    ["Cybersécurité", "Protéger les systèmes, les réseaux et les données", "Renforcement de la sécurité des environnements numériques par la protection, le contrôle des accès et la surveillance."],
    ["Cybersecurity", "Protecting systems, networks and data", "Strengthening digital environments through protection, access control and security monitoring."],
    ["الأمن السيبراني", "حماية الأنظمة والشبكات والبيانات", "تعزيز أمن البيئات الرقمية من خلال الحماية والتحكم في الوصول والمراقبة الأمنية."]),
  "vdi": entry("infracfa",
    ["VDI – Voix, Données & Images", "Une infrastructure de communication structurée", "Conception et réalisation de réseaux de câblage structuré pour transporter la voix, les données et les images dans les bâtiments."],
    ["VDI – Voice, Data & Images", "Structured communication infrastructure", "Design and deployment of structured cabling networks for voice, data and image transmission across buildings."],
    ["الصوت والبيانات والصور", "بنية اتصالات منظمة ومتكاملة", "تصميم وإنجاز شبكات الكابلات المنظمة لنقل الصوت والبيانات والصور داخل المباني."]),
  "fibre-optique": entry("infracfa",
    ["Fibre optique", "Des liaisons à haut débit pour vos infrastructures", "Déploiement de liaisons fibre optique pour assurer des communications rapides et stables entre bâtiments et équipements."],
    ["Optical Fiber", "High-speed links for your infrastructure", "Deployment of fiber-optic links for fast and stable communication between buildings and equipment."],
    ["الألياف البصرية", "روابط عالية السرعة لبنيتكم التحتية", "إنجاز وصلات الألياف البصرية لضمان اتصالات سريعة ومستقرة بين المباني والتجهيزات."]),
  "telephonie": entry("infracfa",
    ["Téléphonie", "Des communications professionnelles fluides", "Intégration de solutions de téléphonie d'entreprise pour faciliter les échanges internes et externes."],
    ["Telephony", "Seamless business communications", "Integration of business telephony solutions to simplify internal and external communications."],
    ["الاتصالات الهاتفية", "اتصالات مهنية سلسة وفعالة", "دمج حلول الاتصالات الهاتفية للمؤسسات لتسهيل التواصل الداخلي والخارجي."]),
  "audiovisuel": entry("infracfa",
    ["Audiovisuel", "Des espaces équipés pour communiquer et présenter", "Conception et intégration de systèmes audiovisuels pour les salles de réunion, espaces de conférence et lieux d'accueil."],
    ["Audiovisual", "Equipped spaces for communication and presentation", "Design and integration of audiovisual systems for meeting rooms, conference spaces and reception areas."],
    ["الأنظمة السمعية والبصرية", "فضاءات مجهزة للتواصل والعروض", "تصميم ودمج الأنظمة السمعية والبصرية لقاعات الاجتماعات والمؤتمرات والاستقبال."]),
  "collaboration": entry("infracfa",
    ["Collaboration", "Connecter les équipes et simplifier le travail collectif", "Mise en place d'environnements collaboratifs facilitant les réunions, le partage d'informations et le travail hybride."],
    ["Collaboration", "Connecting teams and enabling better teamwork", "Deployment of collaboration environments supporting meetings, information sharing and hybrid work."],
    ["حلول التعاون", "ربط الفرق وتسهيل العمل الجماعي", "إنشاء بيئات تعاونية تدعم الاجتماعات وتبادل المعلومات والعمل الهجين."]),
  "videosurveillance": entry("secsur",
    ["Vidéosurveillance", "Améliorer la visibilité et la protection des sites", "Intégration de systèmes vidéo permettant l'observation, l'enregistrement et la supervision des zones à protéger."],
    ["Video Surveillance", "Improving site visibility and protection", "Integration of video systems for observing, recording and monitoring areas that require protection."],
    ["المراقبة بالفيديو", "تعزيز الرؤية وحماية المواقع", "دمج أنظمة الفيديو لمتابعة المناطق التي تتطلب الحماية وتسجيلها والإشراف عليها."]),
  "controle-acces": entry("secsur",
    ["Contrôle d'accès", "Maîtriser les accès aux bâtiments et aux zones sensibles", "Déploiement de solutions permettant de gérer les autorisations d'accès et de suivre les entrées et sorties."],
    ["Access Control", "Managing access to buildings and sensitive areas", "Deployment of solutions to manage access permissions and monitor entries and exits."],
    ["التحكم في الدخول", "إدارة الوصول إلى المباني والمناطق الحساسة", "نشر حلول لإدارة صلاحيات الدخول ومتابعة عمليات الدخول والخروج."]),
  "intrusion": entry("secsur",
    ["Détection d'intrusion", "Détecter les événements et renforcer la sécurité", "Intégration de systèmes de détection destinés à signaler les tentatives d'intrusion et les événements inhabituels."],
    ["Intrusion Detection", "Detecting events and strengthening security", "Integration of detection systems designed to identify intrusion attempts and unusual events."],
    ["كشف التسلل", "رصد الأحداث وتعزيز الأمن", "دمج أنظمة الكشف المصممة لرصد محاولات التسلل والأحداث غير الاعتيادية."]),
  "interphonie": entry("secsur",
    ["Interphonie", "Faciliter l'identification et la communication à l'entrée", "Installation de systèmes d'interphonie et de vidéophonie pour gérer les communications entre les accès et les occupants."],
    ["Intercom Systems", "Simplifying identification and communication at entrances", "Installation of intercom and video intercom systems for communication between entrances and occupants."],
    ["أنظمة الاتصال الداخلي", "تسهيل التعرف والتواصل عند المداخل", "تركيب أنظمة الاتصال الداخلي والمرئي لإدارة التواصل بين المداخل وشاغلي المباني."]),
  "parking": entry("secsur",
    ["Solutions de parking", "Organiser et contrôler les accès aux stationnements", "Intégration de systèmes de gestion de parking pour fluidifier les entrées, les sorties et le contrôle des véhicules."],
    ["Parking Systems", "Organizing and controlling parking access", "Integration of parking management systems to streamline vehicle entry, exit and access control."],
    ["أنظمة مواقف السيارات", "تنظيم ومراقبة الوصول إلى مواقف السيارات", "دمج أنظمة إدارة مواقف السيارات لتسهيل دخول المركبات وخروجها والتحكم في الوصول."]),
  "gtb-bms": entry("sbsaf",
    ["GTB / BMS", "Centraliser la gestion technique du bâtiment", "Intégration de systèmes de gestion technique pour superviser et piloter les équipements et installations d'un bâtiment."],
    ["Building Management Systems (BMS)", "Centralizing building technical management", "Integration of building management systems to monitor and control building equipment and facilities."],
    ["إدارة المباني (GTB / BMS)", "مركزة الإدارة التقنية للمباني", "دمج أنظمة إدارة المباني لمراقبة معدات وتجهيزات المبنى والتحكم فيها."]),
  "detection-incendie": entry("sbsaf",
    ["Détection incendie", "Détecter rapidement les départs de feu", "Conception et intégration de systèmes de détection incendie pour identifier les situations anormales et déclencher les alertes adaptées."],
    ["Fire Detection", "Detecting fire events at an early stage", "Design and integration of fire detection systems to identify abnormal conditions and activate appropriate alerts."],
    ["كشف الحرائق", "الكشف المبكر عن الحرائق", "تصميم ودمج أنظمة كشف الحرائق للتعرف على الحالات غير الطبيعية وإطلاق التنبيهات المناسبة."]),
  "cmsi": entry("sbsaf",
    ["CMSI – Mise en sécurité incendie", "Coordonner les fonctions de mise en sécurité", "Intégration des équipements centralisant les commandes de mise en sécurité incendie et la coordination des dispositifs associés."],
    ["Fire Safety Control System (CMSI)", "Coordinating fire safety functions", "Integration of control equipment centralizing fire safety commands and coordinating associated devices."],
    ["نظام التحكم المركزي في السلامة من الحرائق", "تنسيق وظائف وضع المبنى في حالة الأمان", "دمج معدات التحكم التي تجمع أوامر السلامة من الحرائق وتنسق الأجهزة المرتبطة بها."]),
  "extinction": entry("sbsaf",
    ["Extinction incendie", "Des systèmes adaptés aux risques à protéger", "Intégration de solutions d'extinction adaptées aux locaux, aux équipements et aux risques identifiés."],
    ["Fire Suppression", "Systems tailored to identified protection risks", "Integration of fire suppression solutions suited to facilities, equipment and identified risks."],
    ["أنظمة إطفاء الحرائق", "أنظمة مصممة وفق مخاطر الحماية", "دمج حلول الإطفاء المناسبة للمباني والمعدات والمخاطر المحددة."]),
  "supervision": entry("sbsaf",
    ["Supervision", "Visualiser et piloter les systèmes depuis un point central", "Mise en place d'outils de supervision pour centraliser les informations, visualiser les états et faciliter l'exploitation des installations."],
    ["Supervision", "Monitor and manage systems from a central point", "Deployment of supervision tools to centralize information, visualize system status and support facility operations."],
    ["الإشراف والمراقبة المركزية", "عرض الأنظمة وإدارتها من نقطة مركزية", "إنشاء أدوات إشراف لمركزة المعلومات وعرض حالات الأنظمة وتسهيل تشغيل المنشآت."]),
};
EOF

cat > 'src/pages/[lang]/expertises/[slug].astro' <<'EOF'
---
import MainLayout from "../../../layouts/MainLayout.astro";
import { expertises, categories, type Locale } from "../../../data/expertises";

export function getStaticPaths() {
  const langs = ["fr", "en", "ar"] as const;
  return langs.flatMap((lang) =>
    Object.entries(expertises).map(([slug, expertise]) => ({
      params: { lang, slug },
      props: { expertise },
    }))
  );
}

const { lang, slug } = Astro.params;
const locale = lang as Locale;
const { expertise } = Astro.props;
const content = expertise[locale];
const category = categories[locale][expertise.category];
const rtl = locale === "ar";
const homeLabel = { fr: "Accueil", en: "Home", ar: "الرئيسية" }[locale];
const expertiseLabel = { fr: "Expertises", en: "Expertise", ar: "خبراتنا" }[locale];
const capabilitiesLabel = { fr: "Nos capacités", en: "Our capabilities", ar: "قدراتنا" }[locale];
const applicationsLabel = { fr: "Domaines d'application", en: "Application areas", ar: "مجالات التطبيق" }[locale];
const overviewLabel = { fr: "Aperçu", en: "Overview", ar: "نظرة عامة" }[locale];
const contactLabel = { fr: "Contactez-nous", en: "Contact us", ar: "اتصلوا بنا" }[locale];
const ctaTitle = {
  fr: "Construisons une solution adaptée à vos besoins.",
  en: "Let's build a solution around your needs.",
  ar: "لنبنِ حلاً يناسب احتياجاتكم.",
}[locale];
const switchPaths = ["fr", "en", "ar"].map((l) => ({ lang: l, href: `/${l}/expertises/${slug}` }));
---
<MainLayout title={`${content.title} | DZ IT`} description={content.description}>
  <main class:list={["expertise-page", { rtl }]} lang={locale} dir={rtl ? "rtl" : "ltr"}>
    <section class="hero">
      <div class="hero-content">
        <nav class="breadcrumb"><a href={`/${locale}`}>{homeLabel}</a><span>/</span>{expertiseLabel}</nav>
        <p class="eyebrow">{category}</p>
        <h1>{content.title}</h1>
        <p class="subtitle">{content.subtitle}</p>
        <a class="primary-link" href={`/${locale}/contact`}>{contactLabel} <span>↗</span></a>
      </div>
      <div class="hero-brand" aria-hidden="true">DZ<span>.</span>IT</div>
    </section>

    <section class="content-section overview">
      <p class="section-label"><span>01</span>{overviewLabel}</p>
      <div><h2>{content.subtitle}</h2><p class="description">{content.description}</p></div>
    </section>

    <section class="feature-section">
      <div class="content-section inner">
        <p class="section-label"><span>02</span>{capabilitiesLabel}</p>
        <h2>{locale === "fr" ? "Une approche complète, de l'étude à l'intégration." : locale === "en" ? "A complete approach, from design to integration." : "نهج متكامل من الدراسة إلى التنفيذ."}</h2>
        <div class="feature-grid">
          {content.features.map((feature, i) => (
            <article class="feature-card"><span>{String(i + 1).padStart(2, "0")}</span><i></i><h3>{feature}</h3></article>
          ))}
        </div>
      </div>
    </section>

    <section class="content-section applications">
      <p class="section-label"><span>03</span>{applicationsLabel}</p>
      <div><h2>{locale === "fr" ? "Des solutions adaptées à vos environnements." : locale === "en" ? "Solutions adapted to your environments." : "حلول تتكيف مع بيئاتكم."}</h2>
        <ul>{content.uses.map((use) => <li>{use}</li>)}</ul>
      </div>
    </section>

    <section class="cta"><div class="cta-inner"><h2>{ctaTitle}</h2><a href={`/${locale}/contact`}>{contactLabel} ↗</a></div></section>
    <nav class="languages" aria-label="Language selector">
      {switchPaths.map((item) => <a href={item.href} lang={item.lang} aria-current={item.lang === locale ? "page" : undefined}>{item.lang.toUpperCase()}</a>)}
    </nav>
  </main>
</MainLayout>

<style>
  .expertise-page{--green:#087d68;--dark:#092c2b;--ink:#172b2b;--muted:#647474;color:var(--ink);background:#fff}
  .hero{min-height:570px;position:relative;display:flex;align-items:center;overflow:hidden;padding:125px max(7vw,24px) 85px;color:white;background:radial-gradient(ellipse at 80% 35%,rgba(14,151,126,.42),transparent 36%),linear-gradient(115deg,#071d20,#0b3835 58%,#075d50)}
  .hero:before,.hero:after{content:"";position:absolute;width:520px;height:520px;border:1px solid #ffffff20;border-radius:50%;right:8%;top:50%;transform:translateY(-50%);box-shadow:0 0 0 55px #ffffff08,0 0 0 110px #ffffff05}
  .hero:after{width:350px;height:350px;right:14%;box-shadow:none}
  .hero-content{position:relative;z-index:1;max-width:760px}
  .breadcrumb{display:flex;gap:12px;color:#ffffffa8;font-size:13px;margin-bottom:52px}.breadcrumb a{color:inherit;text-decoration:none}
  .eyebrow,.section-label{text-transform:uppercase;letter-spacing:.12em;font-size:11px;font-weight:700}
  .eyebrow{color:#70d8bf;margin-bottom:18px}
  .hero h1{font-size:clamp(42px,6vw,76px);line-height:1.05;letter-spacing:-.045em;margin:0;font-weight:650}
  .subtitle{color:#ffffffc9;font-size:clamp(17px,2vw,22px);line-height:1.6;max-width:620px;margin:24px 0 32px}
  .primary-link{display:inline-flex;gap:28px;padding:15px 20px;background:white;color:var(--dark);text-decoration:none;font-size:13px;font-weight:700}
  .hero-brand{position:absolute;right:8%;bottom:10%;font-size:clamp(54px,8vw,110px);font-weight:800;letter-spacing:-.08em;color:#ffffff12}.hero-brand span{color:#e45b4c}
  .content-section{width:min(1180px,86%);margin:auto;display:grid;grid-template-columns:.65fr 1.35fr;gap:60px;padding-block:100px}
  .section-label{color:var(--green);display:flex;gap:14px;margin:0}.section-label span{color:#9aabaa}
  .overview h2,.applications h2,.inner>h2{font-size:clamp(28px,3.5vw,42px);line-height:1.2;letter-spacing:-.035em;margin:0 0 24px}
  .description{font-size:17px;line-height:1.9;color:var(--muted);margin:0;max-width:760px}
  .feature-section{background:#f3f7f6}.feature-section .inner{display:block;padding-block:95px 110px}
  .inner>h2{max-width:720px;margin:28px 0 46px}
  .feature-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
  .feature-card{min-height:185px;padding:25px;background:white;border:1px solid #e5edeb}
  .feature-card>span{font-size:12px;color:var(--green);font-weight:700}.feature-card i{display:block;width:34px;height:2px;background:#e45b4c;margin:25px 0 18px}
  .feature-card h3{font-size:17px;line-height:1.5;margin:0;font-weight:600}
  .applications ul{list-style:none;padding:0;margin:25px 0 0;display:grid;grid-template-columns:repeat(2,1fr);gap:0 25px}
  .applications li{padding:17px 0;border-bottom:1px solid #e3eae8;color:#405453}.applications li:before{content:"↗";color:var(--green);margin-inline-end:12px}
  .cta{background:#092c2b;color:white;padding:65px 7%}.cta-inner{width:min(1180px,100%);margin:auto;display:flex;align-items:center;justify-content:space-between;gap:35px}
  .cta h2{font-size:clamp(26px,3.5vw,42px);line-height:1.2;max-width:700px;margin:0}.cta a{flex:none;background:white;color:var(--dark);padding:16px 20px;text-decoration:none;font-weight:700;font-size:13px}
  .languages{display:flex;justify-content:center;gap:10px;padding:18px;background:#f5f8f7}.languages a{padding:8px 13px;color:#536563;text-decoration:none;font-size:12px;font-weight:700}.languages a[aria-current=page]{color:var(--green);background:#e2f2ed}
  .rtl{text-align:right}.rtl .hero-brand{right:auto;left:8%}
  @media(max-width:800px){.hero{min-height:520px}.hero:before{right:-45%}.hero:after{right:-30%}.content-section{grid-template-columns:1fr;gap:25px;padding-block:70px}.feature-section .inner{padding-block:70px}.feature-grid{grid-template-columns:repeat(2,1fr)}.cta-inner{align-items:flex-start;flex-direction:column}}
  @media(max-width:520px){.content-section{width:calc(100% - 40px)}.feature-grid,.applications ul{grid-template-columns:1fr}.hero-brand{display:none}.breadcrumb{margin-bottom:38px}}
</style>
EOF

echo
echo "Created multilingual expertise routes:"
echo "  /fr/expertises/<slug>"
echo "  /en/expertises/<slug>"
echo "  /ar/expertises/<slug>"
echo "19 expertise pages in 3 languages = 57 static routes."
echo "Existing expertise components were backed up, not deleted."
echo
echo "Run: npm run build"
