import type { Locale } from "../i18n/config";

export type { Locale };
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
