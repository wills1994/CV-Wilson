/* eslint-env jest */
import { act } from "react";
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

  test("unknown URLs redirect to the English portfolio", async () => {
    const container = await renderApp("/not-a-real-page");
    expect(window.location.pathname).toBe("/en");
    expect(headingText(container, "skills")).toBe("Technical Expertise");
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

  test.each([
    [
      "/en",
      "Certifications",
      "Education",
      "Introduction to Artificial Intelligence",
      "Azure Fundamentals",
      "Microsoft Certified",
      "Pluralsight Specialization",
      "Web Application Development (CFGS)",
    ],
    [
      "/es",
      "Certificaciones",
      "Educación",
      "Introducción a la Inteligencia Artificial",
      "Fundamentos de Azure",
      "Certificación de Microsoft",
      "Especialización de Pluralsight",
      "Desarrollo de Aplicaciones Web (CFGS)",
    ],
    [
      "/ca",
      "Certificacions",
      "Formació",
      "Introducció a la Intel·ligència Artificial",
      "Fonaments d'Azure",
      "Certificació de Microsoft",
      "Especialització de Pluralsight",
      "Desenvolupament d'Aplicacions Web (CFGS)",
    ],
  ])(
    "localizes certifications and education on %s",
    async (
      path,
      certHeading,
      educationHeading,
      aiTitle,
      azureTitle,
      microsoftIssuer,
      pluralsightIssuer,
      degree
    ) => {
      const container = await renderApp(path);
      const credentials = container.querySelector("#certifications");
      const text = credentials.textContent;

      expect(text).toContain(certHeading);
      expect(text).toContain(educationHeading);
      expect(text).toContain(aiTitle);
      expect(text).toContain(azureTitle);
      expect(text).toContain(microsoftIssuer);
      expect(text).toContain(pluralsightIssuer);
      expect(text).toContain(degree);

      if (path !== "/en") {
        expect(text).not.toContain("Introduction to Artificial Intelligence");
        expect(text).not.toContain("Azure Fundamentals");
        expect(text).not.toContain("Microsoft Certified");
        expect(text).not.toContain("Pluralsight Specialization");
        expect(text).not.toContain("Web Application Development (CFGS)");
      }
    }
  );

  test("English durations use full month and year labels", async () => {
    const container = await renderApp("/en");
    const text = container.querySelector("#experience").textContent;

    expect(text).toContain("5 years 6 months");
    expect(text).not.toMatch(/\bmons\b/);
  });

  test.each([
    [
      "/es",
      "Abrir o cerrar el menú",
      "Perfil de LinkedIn",
      "Barcelona, España",
      "Granollers, España",
      ["Barcelona, Spain", "Granollers, Spain", "LinkedIn Profile"],
    ],
    [
      "/ca",
      "Obre o tanca el menú",
      "Perfil de LinkedIn",
      "Barcelona, Espanya",
      "Granollers, Espanya",
      ["Barcelona, Spain", "Granollers, Spain", "LinkedIn Profile"],
    ],
  ])(
    "localizes menu label, profile link and locations on %s",
    async (path, menuLabel, linkedinProfile, heroLocation, expLocation, raw) => {
      const container = await renderApp(path);
      expect(
        container.querySelector(`button[aria-label="${menuLabel}"]`)
      ).not.toBeNull();
      expect(container.querySelector("#contact").textContent).toContain(
        linkedinProfile
      );
      expect(container.querySelector("#hero").textContent).toContain(
        heroLocation
      );
      expect(container.querySelector("#experience").textContent).toContain(
        expLocation
      );
      raw.forEach((text) => {
        expect(container.textContent).not.toContain(text);
      });
    }
  );

  test.each([
    ["/en", "Email"],
    ["/es", "Correo electrónico"],
    ["/ca", "Correu electrònic"],
  ])("footer icon links have accessible names on %s", async (path, emailLabel) => {
    const container = await renderApp(path);
    const labels = [...container.querySelectorAll("footer a")].map((link) =>
      link.getAttribute("aria-label")
    );
    expect(labels).toEqual([emailLabel, "LinkedIn", "GitHub"]);
  });

  test("desktop language menu closes on outside click, Escape and navigation", async () => {
    const container = await renderApp("/en");
    const openMenu = async () => {
      await click(findButton(container, "EN"));
      expect(findButton(container, "ES")).toBeTruthy();
    };

    await openMenu();
    await act(async () => {
      document.body.dispatchEvent(
        new MouseEvent("mousedown", { bubbles: true })
      );
    });
    expect(findButton(container, "ES")).toBeUndefined();

    await openMenu();
    await act(async () => {
      document.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Escape", bubbles: true })
      );
    });
    expect(findButton(container, "ES")).toBeUndefined();

    await openMenu();
    await click(findButton(container, "Contact"));
    expect(findButton(container, "ES")).toBeUndefined();
  });

  test("mobile menu closes after choosing a language", async () => {
    const container = await renderApp("/en");
    await click(container.querySelector('button[aria-label="Toggle menu"]'));
    const mobileNav = container.querySelector("header nav.flex-col");
    expect(mobileNav).not.toBeNull();

    await click(findButton(mobileNav, "ES"));
    expect(window.location.pathname).toBe("/es");
    expect(container.querySelector("header nav.flex-col")).toBeNull();
  });
});
