import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import {
  SITE_URL,
  localeFor,
  hreflangLinks,
  alternateOgLocales,
} from "../data/locales";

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
  const locale = localeFor(lang);

  useEffect(() => {
    const canonicalUrl = `${SITE_URL}${locale.path}`;

    document.documentElement.lang = locale.htmlLang;
    document.title = locale.title;

    upsertMeta('meta[name="description"]', "content", locale.description);
    upsertMeta('meta[property="og:title"]', "content", locale.title);
    upsertMeta('meta[property="og:description"]', "content", locale.description);
    upsertMeta('meta[property="og:url"]', "content", canonicalUrl);
    upsertMeta('meta[property="og:locale"]', "content", locale.ogLocale);
    upsertMeta('meta[name="twitter:title"]', "content", locale.title);
    upsertMeta('meta[name="twitter:description"]', "content", locale.description);

    const existingAlt = [
      ...document.head.querySelectorAll('meta[property="og:locale:alternate"]'),
    ];
    existingAlt.forEach((el) => el.remove());
    alternateOgLocales(locale.code).forEach((ogLocale) => {
      const el = document.createElement("meta");
      el.setAttribute("property", "og:locale:alternate");
      el.setAttribute("content", ogLocale);
      document.head.appendChild(el);
    });

    upsertLink("canonical", canonicalUrl);
    hreflangLinks().forEach(({ hreflang, path }) => {
      upsertLink("alternate", `${SITE_URL}${path}`, hreflang);
    });
  }, [lang, location.pathname, locale]);

  return null;
};

export default Seo;
