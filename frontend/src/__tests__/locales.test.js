/* eslint-env jest */
import fs from "fs";
import path from "path";
import {
  SITE_URL,
  DEFAULT_LOCALE,
  LOCALES,
  localeFor,
  localeFromPath,
  localeRoutes,
  flagFor,
  hreflangLinks,
  alternateOgLocales,
} from "../data/locales";
import translations from "../data/translations";

const publicDir = path.resolve(__dirname, "../../public");

const decodeHtml = (text) =>
  text
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"');

const attr = (tag, name) => {
  const match = tag.match(new RegExp(`${name}="([^"]*)"`, "i"));
  return match ? decodeHtml(match[1]) : null;
};

const metaContent = (html, key) => {
  const tag = html.match(
    new RegExp(`<meta[^>]*(?:name|property)="${key}"[^>]*>`, "i")
  )?.[0];
  return tag ? attr(tag, "content") : null;
};

describe("Locale registry", () => {
  test("supports en, es and ca in display order", () => {
    expect(LOCALES.map((locale) => locale.code)).toEqual(["en", "es", "ca"]);
    expect(DEFAULT_LOCALE).toBe("en");
  });

  test("every locale declares complete routing, label, flag and SEO data", () => {
    LOCALES.forEach((locale) => {
      expect(locale.path).toMatch(/^\//);
      expect(locale.path).not.toBe("/");
      if (locale.code !== DEFAULT_LOCALE) {
        expect(locale.aliases).not.toContain("/");
      }
      expect(locale.label).toMatch(/^[A-Z]{2}$/);
      expect(locale.hreflang).toBeTruthy();
      expect(locale.htmlLang).toBeTruthy();
      expect(locale.ogLocale).toMatch(/^[a-z]{2}_[A-Z]{2}$/);
      expect(typeof locale.flag).toBe("string");
      expect(locale.flag.length).toBeGreaterThan(0);
      expect(locale.title).toBeTruthy();
      expect(locale.description).toBeTruthy();
    });

    const all = (values) => [...new Set(values)];
    const codes = LOCALES.map((locale) => locale.code);
    const labels = LOCALES.map((locale) => locale.label);
    const flags = LOCALES.map((locale) => locale.flag);
    const paths = LOCALES.flatMap((locale) => [
      locale.path,
      ...locale.aliases,
    ]);
    expect(all(codes)).toHaveLength(codes.length);
    expect(all(labels)).toHaveLength(labels.length);
    expect(all(flags)).toHaveLength(flags.length);
    expect(all(paths)).toHaveLength(paths.length);
  });

  test("every locale has a translations block and vice versa", () => {
    expect(Object.keys(translations).sort()).toEqual(
      LOCALES.map((locale) => locale.code).sort()
    );
  });

  test("localeFor resolves codes and falls back to English", () => {
    expect(localeFor("es").path).toBe("/es");
    expect(localeFor("ca").label).toBe("CA");
    expect(localeFor(DEFAULT_LOCALE)).toBe(localeFor("en"));
    expect(localeFor("fr")).toBe(localeFor("en"));
    expect(localeFor(undefined)).toBe(localeFor("en"));
    expect(localeFor("constructor")).toBe(localeFor("en"));
    expect(localeFor("__proto__")).toBe(localeFor("en"));
    expect(flagFor("en")).toBe("gb");
    expect(flagFor("unknown")).toBe("gb");
  });

  test("localeFromPath resolves canonical paths, aliases and the root", () => {
    expect(localeFromPath("/en").code).toBe("en");
    expect(localeFromPath("/es").code).toBe("es");
    expect(localeFromPath("/cat").code).toBe("ca");
    expect(localeFromPath("/ca").code).toBe("ca");
    expect(localeFromPath("/").code).toBe("en");
    expect(localeFromPath("/ES").code).toBe("es");
    expect(localeFromPath("/es/").code).toBe("es");
    expect(localeFromPath("/catalan").code).toBe("en");
    expect(localeFromPath("/unknown").code).toBe("en");
    expect(localeFromPath("")).toBe(localeFromPath("/"));
  });

  test("localeRoutes derives every route from the registry exactly once", () => {
    const routes = localeRoutes();
    expect(routes).toEqual(
      expect.arrayContaining(["/", "/en", "/es", "/cat", "/ca"])
    );
    expect(routes).toHaveLength(5);
    expect(new Set(routes).size).toBe(routes.length);
    routes.forEach((route) => expect(localeFromPath(route)).toBeTruthy());
  });

  test("hreflang and alternate og:locale are derived from the registry", () => {
    expect(hreflangLinks()).toEqual([
      { hreflang: "en", path: "/en" },
      { hreflang: "es", path: "/es" },
      { hreflang: "ca", path: "/cat" },
      { hreflang: "x-default", path: "/en" },
    ]);
    expect(alternateOgLocales("en")).toEqual(["es_ES", "ca_ES"]);
    expect(alternateOgLocales("es")).toEqual(["en_US", "ca_ES"]);
    expect(alternateOgLocales("ca")).toEqual(["en_US", "es_ES"]);
    expect(alternateOgLocales("unknown")).toEqual(["es_ES", "ca_ES"]);
  });
});

describe("Static SEO artifacts match the registry", () => {
  const html = fs.readFileSync(path.join(publicDir, "index.html"), "utf8");
  const sitemap = fs.readFileSync(path.join(publicDir, "sitemap.xml"), "utf8");
  const english = localeFor("en");

  test("index.html title, description and canonical follow the default locale", () => {
    expect(html).toMatch(
      new RegExp(`<title>${english.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/&/g, "&amp;")}</title>`)
    );
    expect(metaContent(html, "description")).toBe(english.description);
    expect(html).toContain(
      `<link rel="canonical" href="${SITE_URL}${english.path}" />`
    );
    expect(metaContent(html, "og:locale")).toBe(english.ogLocale);
  });

  test("index.html hreflang links and og:locale alternates match the registry", () => {
    hreflangLinks().forEach(({ hreflang, path }) => {
      expect(html).toContain(
        `<link rel="alternate" hreflang="${hreflang}" href="${SITE_URL}${path}" />`
      );
    });
    LOCALES.filter((locale) => locale.code !== english.code).forEach(
      (locale) => {
        expect(alternateOgLocales(english.code)).toContain(locale.ogLocale);
      }
    );
    alternateOgLocales(english.code).forEach((ogLocale) => {
      expect(html).toContain(
        `<meta property="og:locale:alternate" content="${ogLocale}" />`
      );
    });
  });

  test("index.html structured data lists the registry locales", () => {
    const match = html.match(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/
    );
    expect(match).not.toBeNull();
    const jsonLd = JSON.parse(match[1]);
    expect(jsonLd.inLanguage).toEqual(LOCALES.map((locale) => locale.code));
    expect(jsonLd.url).toBe(`${SITE_URL}${english.path}`);
  });

  test("sitemap.xml lists every canonical locale path with its alternates", () => {
    LOCALES.forEach(({ path: localePath }) => {
      expect(sitemap).toContain(`<loc>${SITE_URL}${localePath}</loc>`);
    });
    sitemap.match(/<xhtml:link[^>]+>/g).forEach((link) => {
      const hreflang = attr(link, "hreflang");
      const href = attr(link, "href");
      expect(hreflangLinks().map((entry) => entry.hreflang)).toContain(
        hreflang
      );
      expect(
        hreflangLinks().find((entry) => entry.hreflang === hreflang).path
      ).toBe(href.replace(SITE_URL, ""));
    });
    expect(sitemap.match(/<url>/g)).toHaveLength(LOCALES.length);
  });

  test("robots.txt points at the sitemap and manifest start_url is a locale path", () => {
    const robots = fs.readFileSync(path.join(publicDir, "robots.txt"), "utf8");
    expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);

    const manifest = JSON.parse(
      fs.readFileSync(path.join(publicDir, "site.webmanifest"), "utf8")
    );
    expect(
      LOCALES.some((locale) => locale.path === manifest.start_url)
    ).toBe(true);
  });
});
