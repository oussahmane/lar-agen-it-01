export const locales = ["fr", "en", "ar"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "fr";

export function isLocale(value: string | undefined): value is Locale {
  return locales.includes(value as Locale);
}

export function getDirection(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

export function getLocaleFromPath(pathname: string): Locale {
  const match = pathname.match(/^\/(en|ar|fr)(?=\/|$)/)?.[1];
  return isLocale(match) ? match : defaultLocale;
}

export function getLanguageHref(currentPath: string, locale: string): string {
  if (currentPath === "/") return locale === "fr" ? "/" : `/${locale}`;
  const pathWithoutLocale = currentPath.replace(/^\/(en|ar|fr)(?=\/|$)/, "");
  return locale === "fr"
    ? `/fr${pathWithoutLocale}`
    : `/${locale}${pathWithoutLocale}`;
}

export const languageOptions = [
  { code: "en", label: "EN", flag: "🇬🇧", name: "English" },
  { code: "ar", label: "AR", flag: "🇩🇿", name: "العربية" },
  { code: "fr", label: "FR", flag: "🇫🇷", name: "Français" },
] as const;
