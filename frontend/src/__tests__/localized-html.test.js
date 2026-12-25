/* eslint-env jest */
import fs from "fs";
import path from "path";
import {
  localizeHtml,
  localizedPages,
} from "../../scripts/localize-build-html";
import {
  LOCALES,
  SITE_URL,
  hreflangLinks,
  alternateOgLocales,
} from "../data/locales";

const template = fs.readFileSync(
  path.resolve(__dirname, "../../public/index.html"),
  "utf8"
);

const decodeHtml = (text) =>
  text
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

const attr = (tag, name) => {
  const match = tag.match(new RegExp(`${name}="([^"]*)"`, "i"));
  return match ? decodeHtml(match[1]) : null;
};

const tags = (html, pattern) => html.match(pattern) || [];

describe("Localized static HTML shells", () => {
  test("covers every localized route and alias except the root", () => {
    const pages = localizedPages();
    expect(pages.map(({ route }) => route)).toEqual([
      "/en",
      "/es",
      "/cat",
      "/ca",
    ]);
    expect(
      pages.reduce((codes, { route, locale }) => ({ ...codes, [route]: locale.code }), {})
    ).toEqual({ "/en": "en", "/es": "es", "/cat": "ca", "/ca": "ca" });
  });

  test.each(LOCALES.map((locale) => [locale.code, locale]))(
    "writes locale metadata into the HTML shell for %s",
    (_code, locale) => {
      const html = localizeHtml(template, locale);

      expect(html).toContain(`<html lang="${locale.htmlLang}">`);
      expect(html).toMatch(
        new RegExp(
          `<title>${locale.title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/&/g, "&amp;")}</title>`
        )
      );

      expect(html.match(/rel="canonical"/g)).toHaveLength(1);
      const canonical = tags(html, /<link[^>]*rel="canonical"[^>]*>/g)[0];
      expect(attr(canonical, "href")).toBe(`${SITE_URL}${locale.path}`);

      const meta = (key) =>
        tags(
          html,
          new RegExp(`<meta[^>]*(?:name|property)="${key}"[^>]*>`, "g")
        ).map((tag) => attr(tag, "content"));

      expect(meta("description")).toEqual([locale.description]);
      expect(meta("og:title")).toEqual([locale.title]);
      expect(meta("og:description")).toEqual([locale.description]);
      expect(meta("og:url")).toEqual([`${SITE_URL}${locale.path}`]);
      expect(meta("og:locale")).toEqual([locale.ogLocale]);
      expect(meta("og:locale:alternate")).toEqual(
        alternateOgLocales(locale.code)
      );
      expect(meta("twitter:title")).toEqual([locale.title]);
      expect(meta("twitter:description")).toEqual([locale.description]);

      hreflangLinks().forEach(({ hreflang, path: hrefPath }) => {
        expect(html).toContain(
          `hreflang="${hreflang}" href="${SITE_URL}${hrefPath}"`
        );
      });
    }
  );
});
