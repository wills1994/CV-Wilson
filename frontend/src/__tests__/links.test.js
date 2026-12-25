/* eslint-env jest */
import fs from "fs";
import path from "path";
import { setup, cleanup, renderApp } from "../test-utils";
import { profileData } from "../data/content";

beforeEach(setup);
afterEach(cleanup);

const SECTION_IDS = ["hero", "skills", "experience", "certifications", "contact"];

describe("Links", () => {
  test("header shows the full name", async () => {
    const container = await renderApp("/en");
    const brand = container.querySelector('header a[href="#hero"]');
    expect(brand).not.toBeNull();
    expect(brand.textContent.trim()).toBe("W. Pinto Dsouza");
  });

  test("every anchor has a valid, non-empty target", async () => {
    const container = await renderApp("/en");
    const links = [...container.querySelectorAll("a[href]")];

    expect(links.length).toBeGreaterThan(0);

    for (const link of links) {
      const href = link.getAttribute("href");
      expect(href).toBeTruthy();
      expect(href).not.toMatch(/undefined|null|javascript:/i);

      if (href.startsWith("mailto:")) {
        expect(href).toMatch(/^mailto:[^\s@]+@[^\s@]+\.[a-z]{2,}$/i);
      } else if (href.startsWith("#")) {
        expect(container.querySelector(href)).not.toBeNull();
      } else {
        const url = new URL(href);
        expect(["http:", "https:"]).toContain(url.protocol);
        expect(url.hostname).toBeTruthy();
        expect(link.getAttribute("target")).toBe("_blank");
        expect(link.getAttribute("rel")).toContain("noopener");
        expect(link.getAttribute("rel")).toContain("noreferrer");
      }
    }
  });

  test("contact, social and certification links are present", async () => {
    const container = await renderApp("/en");
    const hrefs = [...container.querySelectorAll("a[href]")].map((link) =>
      link.getAttribute("href")
    );

    expect(profileData.email).toBe("wilsonpinto1994@gmail.com");
    expect(profileData.certifications.length).toBeGreaterThan(0);
    profileData.certifications.forEach((cert) => {
      expect(cert.link).toMatch(/^https:\/\//);
    });

    expect(hrefs).toEqual(
      expect.arrayContaining([
        `mailto:${profileData.email}`,
        profileData.linkedin,
        profileData.github,
        ...profileData.certifications.map((cert) => cert.link),
      ])
    );
  });

  test("all internal sections and images exist", async () => {
    const container = await renderApp("/en");

    SECTION_IDS.forEach((sectionId) => {
      expect(container.querySelector(`#${sectionId}`)).not.toBeNull();
    });

    const images = [...container.querySelectorAll("img")];
    expect(images.length).toBeGreaterThan(0);
    images.forEach((image) => {
      const src = image.getAttribute("src");
      expect(src).toBeTruthy();
      expect(image.getAttribute("alt")).toBeTruthy();
      if (src.startsWith("/")) {
        expect(
          fs.existsSync(path.resolve(__dirname, "../../public", src.slice(1)))
        ).toBe(true);
      } else {
        expect(() => new URL(src)).not.toThrow();
      }
    });
  });

  test("experience entries use consistent role and company formatting", async () => {
    const container = await renderApp("/en");
    const experienceText = container.querySelector("#experience").textContent;

    expect(experienceText).toContain("FullStack Web Developer");
    expect(experienceText).not.toContain("(Freelancer)");
    expect(experienceText).toContain("Serunion S.A. / Indra");
    expect(experienceText).toContain("Applus Automotive / Grupo ICA");
    expect(experienceText).not.toMatch(/SERUNION|APPLUS AUTOMOTIVE|GRUPO ICA/);
  });

  test("contact section omits duplicated email and location details", async () => {
    const container = await renderApp("/en");
    const contactText = container.querySelector("#contact").textContent;

    expect(contactText).not.toContain(profileData.email);
    expect(contactText).not.toContain(profileData.location);
  });

  test("footer shows the 2027 copyright", async () => {
    const container = await renderApp("/en");
    expect(container.querySelector("footer").textContent).toContain(
      "© 2027 Wilson Pinto Dsouza."
    );
  });
});
