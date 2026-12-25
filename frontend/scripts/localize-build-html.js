/**
 * Writes a static HTML shell per localized route with that locale's metadata
 * already in the markup, so non-JS clients (social preview bots, crawlers)
 * see the right language without running React.
 *
 * Reads the built index.html and the locale registry in src/data/locales.js
 * (the same source the runtime SEO component uses) so metadata cannot drift.
 */

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const loadLocales = () => {
  const file = path.join(__dirname, "../src/data/locales.js");
  const source = fs
    .readFileSync(file, "utf8")
    .replace(/\bexport const\b/g, "const");
  const sandbox = { module: { exports: {} } };
  vm.runInNewContext(
    `${source}\nmodule.exports = { SITE_URL, LOCALES, alternateOgLocales };`,
    sandbox,
    { filename: file }
  );
  return sandbox.module.exports;
};

const { SITE_URL, LOCALES, alternateOgLocales } = loadLocales();

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const setAttr = (tag, attr, value) =>
  tag.replace(new RegExp(`\\b${attr}="[^"]*"`), `${attr}="${escapeHtml(value)}"`);

const replaceMeta = (html, attr, key, value) =>
  html.replace(
    new RegExp(`<meta\\b[^>]*\\b${attr}="${key}"[^>]*>`),
    (tag) => setAttr(tag, "content", value)
  );

const localizeHtml = (template, locale) => {
  const canonicalUrl = `${SITE_URL}${locale.path}`;
  let html = template
    .replace(/<html lang="[^"]*">/, `<html lang="${escapeHtml(locale.htmlLang)}">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(locale.title)}</title>`)
    .replace(
      /<link\b[^>]*\brel="canonical"[^>]*>/,
      (tag) => setAttr(tag, "href", canonicalUrl)
    );

  html = replaceMeta(html, "name", "description", locale.description);
  html = replaceMeta(html, "property", "og:title", locale.title);
  html = replaceMeta(html, "property", "og:description", locale.description);
  html = replaceMeta(html, "property", "og:url", canonicalUrl);
  html = replaceMeta(html, "property", "og:locale", locale.ogLocale);
  html = replaceMeta(html, "name", "twitter:title", locale.title);
  html = replaceMeta(html, "name", "twitter:description", locale.description);

  html = html.replace(
    /\s*<meta\b[^>]*\bproperty="og:locale:alternate"[^>]*>/g,
    ""
  );
  const alternates = alternateOgLocales(locale.code)
    .map(
      (ogLocale) =>
        `<meta property="og:locale:alternate" content="${escapeHtml(ogLocale)}"/>`
    )
    .join("");
  html = html.replace(
    /(<meta\b[^>]*\bproperty="og:locale"[^>]*>)/,
    (tag) => `${tag}${alternates}`
  );

  return html;
};

const localizedPages = () => {
  const pages = [];
  LOCALES.forEach((locale) => {
    [locale.path, ...locale.aliases].forEach((route) => {
      if (route !== "/") pages.push({ route, locale });
    });
  });
  return pages;
};

const main = () => {
  const buildDir = path.resolve(__dirname, "../build");
  const template = fs.readFileSync(path.join(buildDir, "index.html"), "utf8");

  localizedPages().forEach(({ route, locale }) => {
    const outFile = path.join(buildDir, route.replace(/^\/+/, ""), "index.html");
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, localizeHtml(template, locale), "utf8");
    console.log(`Localized HTML: ${route} -> ${path.relative(process.cwd(), outFile)}`);
  });
};

if (require.main === module) {
  main();
}

module.exports = { localizeHtml, localizedPages };
