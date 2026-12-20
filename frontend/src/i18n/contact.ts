import type { Locale } from "./config";

export const contactPageCopy: Record<
  Locale,
  {
    title: string;
    description: string;
    detailsEyebrow: string;
    detailsTitle: string;
    detailsIntro: string;
    emailLabel: string;
    phoneLabel: string;
    whatsappLabel: string;
    addressLabel: string;
    mapTitle: string;
    openMaps: string;
    openAddress: string;
    whatsappAction: string;
    callAction: string;
    placeholder: string;
    mapPlaceholder: string;
    mobileActionsLabel: string;
    whatsappMessage: string;
  }
> = {
  fr: {
    title: "Contact",
    description:
      "Contactez DZ IT pour vos projets d'infrastructure IT, de solutions technologiques et de systèmes de sécurité.",
    detailsEyebrow: "COORDONNÉES",
    detailsTitle: "Nous contacter",
    detailsIntro:
      "Retrouvez les coordonnées de DZ IT, l'adresse du bureau et l'accès à la localisation.",
    emailLabel: "E-mail",
    phoneLabel: "Téléphone",
    whatsappLabel: "WhatsApp",
    addressLabel: "Adresse",
    mapTitle: "Localisation du bureau DZ IT",
    openMaps: "Ouvrir dans Google Maps",
    openAddress: "Voir l'adresse sur Google Maps",
    whatsappAction: "Écrire sur WhatsApp",
    callAction: "Appeler",
    placeholder: "À renseigner",
    mapPlaceholder:
      "Emplacement Google Maps en attente. L'adresse officielle du bureau DZ IT doit être renseignée.",
    mobileActionsLabel: "Actions de contact rapide",
    whatsappMessage:
      "Bonjour DZ IT, je souhaite obtenir des informations sur vos solutions et discuter d'un projet.",
  },
  en: {
    title: "Contact",
    description:
      "Contact DZ IT about IT infrastructure, technology solutions and security systems projects.",
    detailsEyebrow: "CONTACT DETAILS",
    detailsTitle: "Get in touch",
    detailsIntro:
      "Find DZ IT contact details, the office address and the office location.",
    emailLabel: "Email",
    phoneLabel: "Phone",
    whatsappLabel: "WhatsApp",
    addressLabel: "Address",
    mapTitle: "DZ IT office location",
    openMaps: "Open in Google Maps",
    openAddress: "View the address on Google Maps",
    whatsappAction: "Message on WhatsApp",
    callAction: "Call",
    placeholder: "To be provided",
    mapPlaceholder:
      "Google Maps location pending. The official DZ IT office address still needs to be provided.",
    mobileActionsLabel: "Quick contact actions",
    whatsappMessage:
      "Hello DZ IT, I would like information about your solutions and to discuss a project.",
  },
  ar: {
    title: "اتصلوا بنا",
    description:
      "تواصلوا مع DZ IT بخصوص مشاريع البنية التحتية لتكنولوجيا المعلومات والحلول التقنية وأنظمة الأمن.",
    detailsEyebrow: "بيانات الاتصال",
    detailsTitle: "تواصلوا معنا",
    detailsIntro:
      "اطلعوا على بيانات الاتصال الخاصة بـ DZ IT وعنوان المكتب وموقع الشركة.",
    emailLabel: "البريد الإلكتروني",
    phoneLabel: "الهاتف",
    whatsappLabel: "واتساب",
    addressLabel: "العنوان",
    mapTitle: "موقع مكتب DZ IT",
    openMaps: "فتح في خرائط Google",
    openAddress: "عرض العنوان على خرائط Google",
    whatsappAction: "مراسلة عبر واتساب",
    callAction: "اتصال",
    placeholder: "يُرجى التزويد",
    mapPlaceholder:
      "موقع خرائط Google قيد الانتظار. يجب تزويد عنوان المكتب الرسمي لـ DZ IT.",
    mobileActionsLabel: "إجراءات اتصال سريعة",
    whatsappMessage:
      "مرحباً DZ IT، أرغب في الحصول على معلومات حول حلولكم ومناقشة مشروع.",
  },
};
