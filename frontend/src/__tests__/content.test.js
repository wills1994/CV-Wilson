/* eslint-env jest */
import {
  profileData,
  certifications,
  education,
  experience,
} from "../data/content";

const EXPECTED_IDS = {
  certifications: [
    "microsoft-ai-introduction",
    "microsoft-azure-fundamentals",
    "pluralsight-rest-graphql-aspnet",
    "platzi-backend-frontend",
  ],
  education: ["cfgs-web-application-development"],
  experience: [
    "wolters-kluwer-fullstack-dotnet",
    "wolters-kluwer-appsec-engineer",
    "at-infoserveis-fullstack-dotnet",
    "freelancer-nutrimat-fullstack-web",
    "serunion-indra-fullstack-dotnet",
    "applus-itv-fullstack-dotnet",
    "caixa-bank-fullstack-dotnet",
    "vueling-fullstack-dotnet",
  ],
};

describe("CV content module", () => {
  test("keeps stable, unique ids for every content entry", () => {
    expect(profileData.certifications.map((entry) => entry.id)).toEqual(
      EXPECTED_IDS.certifications
    );
    expect(profileData.education.map((entry) => entry.id)).toEqual(
      EXPECTED_IDS.education
    );
    expect(profileData.experience.map((entry) => entry.id)).toEqual(
      EXPECTED_IDS.experience
    );

    const allIds = [
      ...EXPECTED_IDS.certifications,
      ...EXPECTED_IDS.education,
      ...EXPECTED_IDS.experience,
    ];
    expect(new Set(allIds).size).toBe(allIds.length);
    allIds.forEach((id) => {
      expect(typeof id).toBe("string");
      expect(id.length).toBeGreaterThan(0);
    });
  });

  test("English and the default locale resolve the canonical text", () => {
    expect(certifications()).toEqual(certifications("en"));
    expect(education()).toEqual(education("en"));
    expect(experience()).toEqual(experience("en"));

    certifications("en").forEach((entry, idx) => {
      const canonical = profileData.certifications[idx];
      expect(entry.title).toBe(canonical.title);
      expect(entry.issuer).toBe(canonical.issuer);
      expect(entry.id).toBe(canonical.id);
    });
  });

  test("an unknown locale falls back to canonical English field by field", () => {
    expect(certifications("fr")).toEqual(certifications("en"));
    expect(education("fr")).toEqual(education("en"));
    expect(experience("fr")).toEqual(experience("en"));
  });

  test.each(["es", "ca"])(
    "%s overrides every certification and education entry",
    (locale) => {
      const localizedCerts = certifications(locale);
      expect(localizedCerts.map((entry) => entry.id)).toEqual(
        EXPECTED_IDS.certifications
      );
      localizedCerts.forEach((entry) => {
        const english = profileData.certifications.find(
          (cert) => cert.id === entry.id
        );
        expect(entry.title).toBeTruthy();
        expect(entry.issuer).toBeTruthy();
        expect(entry.title).not.toBe(english.title);
        expect(entry.issuer).not.toBe(english.issuer);
        expect(entry.year).toBe(english.year);
        expect(entry.icon).toBe(english.icon);
        expect(entry.link).toBe(english.link);
      });

      const localizedEducation = education(locale);
      expect(localizedEducation.map((entry) => entry.id)).toEqual(
        EXPECTED_IDS.education
      );
      localizedEducation.forEach((entry) => {
        const english = profileData.education.find(
          (edu) => edu.id === entry.id
        );
        expect(entry.degree).toBeTruthy();
        expect(entry.degree).not.toBe(english.degree);
        expect(entry.institution).toBe(english.institution);
        expect(entry.period).toBe(english.period);
      });
    }
  );

  test.each(["es", "ca"])(
    "%s overrides every experience role's project and achievements",
    (locale) => {
      const localized = experience(locale);
      expect(localized.map((entry) => entry.id)).toEqual(EXPECTED_IDS.experience);

      localized.forEach((entry) => {
        const english = profileData.experience.find(
          (exp) => exp.id === entry.id
        );
        expect(entry.project).toBeTruthy();
        expect(entry.project).not.toBe(english.project);
        expect(Array.isArray(entry.achievements)).toBe(true);
        expect(entry.achievements).toHaveLength(english.achievements.length);
        entry.achievements.forEach((achievement, idx) => {
          expect(achievement.category).toBeTruthy();
          expect(achievement.description).toBeTruthy();
          expect(achievement.category).not.toBe(
            english.achievements[idx].category
          );
          expect(achievement.description).not.toBe(
            english.achievements[idx].description
          );
        });

        // Facts are locale-independent
        expect(entry.role).toBe(english.role);
        expect(entry.company).toBe(english.company);
        expect(entry.location).toBe(english.location);
        expect(entry.period).toEqual(english.period);
        expect(entry.techStack).toEqual(english.techStack);
        expect(entry.current).toBe(english.period.end === "present");
      });
    }
  );

  test("translations read the canonical English hero copy from content", async () => {
    const { default: translations } = await import("../data/translations");
    expect(translations.en.hero.title).toBe(profileData.title);
    expect(translations.en.hero.summary).toBe(profileData.summary);
    expect(profileData.phone).toBeUndefined();
  });

  test("experience exposes structured periods and derives current from an open-ended end", () => {
    experience("en").forEach((entry) => {
      expect(entry.period.start).toEqual({
        month: expect.any(String),
        year: expect.any(Number),
      });
      expect(
        entry.period.end === "present" ||
          (typeof entry.period.end?.month === "string" &&
            typeof entry.period.end?.year === "number")
      ).toBe(true);
      expect(entry.current).toBe(entry.period.end === "present");
    });
  });
});
