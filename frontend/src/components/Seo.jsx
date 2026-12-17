import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import { SITE_URL, SEO_BY_LANG, HREFLANGS } from "../data/seo";

const upsertMeta = (selector, attr, value) => {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    const match = selector.match(/\[(name|property)="([^"]+)"\]/);
    if (match) el.setAttribute(match[1], match[2]);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
};

const upsertLink = (rel, href, hreflang) => {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]`;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    if (hreflang) el.setAttribute("hreflang", hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
};

const Seo = () => {
  const { lang } = useLanguage();
  const location = useLocation();
  const seo = SEO_BY_LANG[lang] || SEO_BY_LANG.en;

  useEffect(() => {
    const canonicalUrl = `${SITE_URL}${seo.path}`;

    document.documentElement.lang = seo.htmlLang;
    document.title = seo.title;

    upsertMeta('meta[name="description"]', "content", seo.description);
    upsertMeta('meta[property="og:title"]', "content", seo.title);
    upsertMeta('meta[property="og:description"]', "content", seo.description);
    upsertMeta('meta[property="og:url"]', "content", canonicalUrl);
    upsertMeta('meta[property="og:locale"]', "content", seo.ogLocale);
    upsertMeta('meta[name="twitter:title"]', "content", seo.title);
    upsertMeta('meta[name="twitter:description"]', "content", seo.description);

    const existingAlt = [
      ...document.head.querySelectorAll('meta[property="og:locale:alternate"]'),
    ];
    existingAlt.forEach((el) => el.remove());
    seo.alternateLocales.forEach((locale) => {
      const el = document.createElement("meta");
      el.setAttribute("property", "og:locale:alternate");
      el.setAttribute("content", locale);
      document.head.appendChild(el);
    });

    upsertLink("canonical", canonicalUrl);
    HREFLANGS.forEach(({ hreflang, path }) => {
      upsertLink("alternate", `${SITE_URL}${path}`, hreflang);
    });
  }, [lang, location.pathname, seo]);

  return null;
};

export default Seo;
