/* eslint-env jest */
import { setup, cleanup, renderApp, click, findButton } from "../test-utils";

beforeEach(setup);
afterEach(cleanup);

const headingText = (container, section) =>
  container.querySelector(`#${section} h2`).textContent;

describe("Language selection", () => {
  test("defaults to English on /", async () => {
    const container = await renderApp("/");
    expect(headingText(container, "skills")).toBe("Technical Expertise");
    expect(headingText(container, "experience")).toBe("Professional Journey");
    expect(headingText(container, "certifications")).toBe(
      "Certifications, Education & Languages"
    );
    expect(headingText(container, "contact")).toBe("Let's Connect");
  });

  test("desktop switcher changes the language and URL", async () => {
    const container = await renderApp("/en");

    // English -> Spanish
    await click(findButton(container, "EN"));
    await click(findButton(container, "ES"));

    expect(window.location.pathname).toBe("/es");
    expect(headingText(container, "skills")).toBe("Experiencia Técnica");
    expect(headingText(container, "experience")).toBe("Trayectoria Profesional");
    expect(headingText(container, "certifications")).toBe(
      "Certificaciones, Educación e Idiomas"
    );
    expect(headingText(container, "contact")).toBe("Conectemos");
    expect(findButton(container, "Habilidades")).toBeTruthy();
    expect(findButton(container, "Contactar")).toBeTruthy();
    expect(findButton(container, "ES")).toBeTruthy();
    // Dropdown closed after selecting a language
    expect(findButton(container, "CA")).toBeUndefined();

    // Spanish -> Catalan
    await click(findButton(container, "ES"));
    await click(findButton(container, "CA"));

    expect(window.location.pathname).toBe("/cat");
    expect(headingText(container, "skills")).toBe("Experiència tècnica");
    expect(headingText(container, "experience")).toBe("Trajectòria professional");
    expect(headingText(container, "certifications")).toBe(
      "Certificacions, educació i idiomes"
    );
    expect(headingText(container, "contact")).toBe("Connectem");
    expect(findButton(container, "Habilitats")).toBeTruthy();
    expect(findButton(container, "CA")).toBeTruthy();

    // Catalan -> English
    await click(findButton(container, "CA"));
    await click(findButton(container, "EN"));

    expect(window.location.pathname).toBe("/en");
    expect(headingText(container, "skills")).toBe("Technical Expertise");
    expect(findButton(container, "Skills")).toBeTruthy();
    expect(findButton(container, "EN")).toBeTruthy();
  });

  test.each([
    ["/en", "Technical Expertise"],
    ["/es", "Experiencia Técnica"],
    ["/ca", "Experiència tècnica"],
    ["/cat", "Experiència tècnica"],
  ])("direct route %s renders the expected language", async (path, expected) => {
    const container = await renderApp(path);
    expect(headingText(container, "skills")).toBe(expected);
  });

  test("language selector buttons include a flag icon", async () => {
    const container = await renderApp("/en");

    const current = findButton(container, "EN");
    expect(current.querySelector("svg")).not.toBeNull();

    await click(current);
    ["EN", "ES", "CA"].forEach((code) => {
      const option = findButton(container, code);
      expect(option.querySelector("svg")).not.toBeNull();
    });

    await click(container.querySelector('button[aria-label="Toggle menu"]'));
    const mobileNav = container.querySelector("header nav.flex-col");
    ["EN", "ES", "CA"].forEach((code) => {
      const option = findButton(mobileNav, code);
      expect(option.querySelector("svg")).not.toBeNull();
    });
  });

  test("mobile language buttons change the language and URL", async () => {
    const container = await renderApp("/en");

    await click(container.querySelector('button[aria-label="Toggle menu"]'));
    const mobileNav = container.querySelector("header nav.flex-col");
    expect(mobileNav).not.toBeNull();

    await click(findButton(mobileNav, "ES"));

    expect(window.location.pathname).toBe("/es");
    expect(headingText(container, "skills")).toBe("Experiencia Técnica");
  });

  test.each([
    [
      "/en",
      ["Catalan", "English", "Spanish", "Hindi", "Konkani"],
      "Full Professional",
      "Native or Bilingual",
    ],
    [
      "/es",
      ["Catalán", "Inglés", "Español", "Hindi", "Konkani"],
      "Competencia profesional completa",
      "Nativo o bilingüe",
    ],
    [
      "/ca",
      ["Català", "Anglès", "Espanyol", "Hindi", "Konkani"],
      "Competència professional plena",
      "Nadiu o bilingüe",
    ],
  ])(
    "localizes language names and levels on %s",
    async (path, names, fullLevel, nativeLevel) => {
      const container = await renderApp(path);
      const credentialsText = container.querySelector("#certifications").textContent;

      names.forEach((name) => expect(credentialsText).toContain(name));
      expect(credentialsText).toContain(fullLevel);
      expect(credentialsText).toContain(nativeLevel);

      if (path !== "/en") {
        ["Catalan", "English", "Spanish"].forEach((name) =>
          expect(credentialsText).not.toContain(name)
        );
      }
    }
  );
});
