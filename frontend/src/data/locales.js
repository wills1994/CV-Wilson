/**
 * Locale registry.
 *
 * Single source of truth for every locale the site supports: canonical path
 * and aliases, switcher label, flag identity, and SEO metadata. Runtime
 * routing, the language switcher, flags and <Seo /> all read from here.
 */

export const SITE_URL = "https://wilsonpinto-developer.com";

export const DEFAULT_LOCALE = "en";

export const LOCALES = [
  {
    code: "en",
    path: "/en",
    aliases: ["/"],
    label: "EN",
    hreflang: "en",
    htmlLang: "en",
    ogLocale: "en_US",
    flag: "gb",
    title:
      "Wilson Pinto Dsouza | FullStack .NET Developer & Application Security Engineer",
    description:
      "Portfolio of Wilson Pinto Dsouza, FullStack .NET Developer and Application Security Engineer in Barcelona. 10+ years building secure .NET, Angular, APIs and IAM solutions.",
  },
  {
    code: "es",
    path: "/es",
    aliases: [],
    label: "ES",
    hreflang: "es",
    htmlLang: "es",
    ogLocale: "es_ES",
    flag: "es",
    title:
      "Wilson Pinto Dsouza | Desarrollador FullStack .NET e Ingeniero de Seguridad de Aplicaciones",
    description:
      "Portafolio de Wilson Pinto Dsouza, Desarrollador FullStack .NET e Ingeniero de Seguridad de Aplicaciones en Barcelona. Más de 10 años creando soluciones .NET, Angular, APIs e IAM seguras.",
  },
  {
    code: "ca",
    path: "/cat",
    aliases: ["/ca"],
    label: "CA",
    hreflang: "ca",
    htmlLang: "ca",
    ogLocale: "ca_ES",
    flag: "ca",
    title:
      "Wilson Pinto Dsouza | Desenvolupador FullStack .NET i Enginyer de Seguretat d'Aplicacions",
    description:
      "Portafoli de Wilson Pinto Dsouza, Desenvolupador FullStack .NET i Enginyer de Seguretat d'Aplicacions a Barcelona. Més de 10 anys creant solucions .NET, Angular, APIs i IAM segures.",
  },
];

const localesByCode = new Map(LOCALES.map((locale) => [locale.code, locale]));

const localesByPath = new Map();
LOCALES.forEach((locale) => {
  localesByPath.set(locale.path, locale);
  locale.aliases.forEach((alias) => localesByPath.set(alias, locale));
});

const normalizePath = (pathname) => {
  const normalized = (pathname || "").toLowerCase().replace(/\/+$/, "");
  return normalized || "/";
};

export const localeFor = (code) =>
  localesByCode.get(code) || localesByCode.get(DEFAULT_LOCALE);

export const localeFromPath = (pathname) =>
  localesByPath.get(normalizePath(pathname)) ||
  localesByCode.get(DEFAULT_LOCALE);

export const localeRoutes = () => [
  ...new Set(
    LOCALES.flatMap((locale) => [locale.path, ...locale.aliases])
  ),
];

export const flagFor = (code) => localeFor(code).flag;

export const hreflangLinks = () => [
  ...LOCALES.map(({ hreflang, path }) => ({ hreflang, path })),
  { hreflang: "x-default", path: localeFor(DEFAULT_LOCALE).path },
];

export const alternateOgLocales = (code) =>
  LOCALES.filter((locale) => locale.code !== localeFor(code).code).map(
    (locale) => locale.ogLocale
  );
