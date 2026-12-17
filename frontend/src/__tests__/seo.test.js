/* eslint-env jest */
import fs from "fs";
import path from "path";
import { setup, cleanup, renderApp, click, findButton } from "../test-utils";

beforeEach(setup);
afterEach(cleanup);

const meta = (selector) => document.head.querySelector(selector)?.getAttribute("content");

describe("SEO", () => {
  test("static index.html exposes crawlable metadata and structured data", () => {
    const publicDir = path.resolve(__dirname, "../../public");
    const html = fs.readFileSync(path.join(publicDir, "index.html"), "utf8");

    expect(html).toMatch(/<meta\s+name="description"/);
    expect(html).toContain('rel="canonical"');
    expect(html).toContain('hreflang="en"');
    expect(html).toContain('hreflang="es"');
    expect(html).toContain('hreflang="ca"');
    expect(html).toContain('property="og:image"');
    expect(html).toContain('name="twitter:card"');
    expect(html).toContain("application/ld+json");
    expect(html).toContain('"@type":"Person"');
    expect(html).toMatch(/<noscript>[\s\S]*Wilson Pinto Dsouza[\s\S]*<\/noscript>/);

    const robots = fs.readFileSync(path.join(publicDir, "robots.txt"), "utf8");
    expect(robots).toContain("Sitemap:");
    const sitemap = fs.readFileSync(path.join(publicDir, "sitemap.xml"), "utf8");
    ["/en", "/es", "/cat"].forEach((route) =>
      expect(sitemap).toContain(`https://dotnet-dev-wilson.emergent.host${route}`)
    );
    expect(
      fs.existsSync(path.join(publicDir, "og-image.png"))
    ).toBe(true);
    expect(
      fs.existsSync(path.join(publicDir, "site.webmanifest"))
    ).toBe(true);
  });

  test("English route sets localized metadata", async () => {
    await renderApp("/en");
    expect(document.documentElement.lang).toBe("en");
    expect(document.title).toContain("FullStack .NET Developer");
    expect(meta('meta[name="description"]')).toContain("Wilson Pinto Dsouza");
    expect(meta('meta[property="og:locale"]')).toBe("en_US");
    expect(meta('meta[property="og:url"]')).toBe(
      "https://dotnet-dev-wilson.emergent.host/en"
    );
    expect(
      document.head.querySelector('link[rel="canonical"]').getAttribute("href")
    ).toBe("https://dotnet-dev-wilson.emergent.host/en");
    expect(
      document.head.querySelectorAll('link[rel="alternate"][hreflang]').length
    ).toBe(4);
  });

  test("switching language updates lang, title, locale and canonical", async () => {
    const container = await renderApp("/en");

    await click(findButton(container, "EN"));
    await click(findButton(container, "ES"));

    expect(document.documentElement.lang).toBe("es");
    expect(document.title).toContain("Desarrollador FullStack .NET");
    expect(meta('meta[property="og:locale"]')).toBe("es_ES");
    expect(meta('meta[property="og:url"]')).toBe(
      "https://dotnet-dev-wilson.emergent.host/es"
    );
    expect(
      document.head.querySelector('link[rel="canonical"]').getAttribute("href")
    ).toBe("https://dotnet-dev-wilson.emergent.host/es");

    await click(findButton(container, "ES"));
    await click(findButton(container, "CA"));

    expect(document.documentElement.lang).toBe("ca");
    expect(document.title).toContain("Desenvolupador FullStack .NET");
    expect(meta('meta[property="og:locale"]')).toBe("ca_ES");
    expect(
      document.head.querySelector('link[rel="canonical"]').getAttribute("href")
    ).toBe("https://dotnet-dev-wilson.emergent.host/cat");
  });
});
