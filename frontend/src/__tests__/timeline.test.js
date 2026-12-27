/* eslint-env jest */
import { buildTimeline } from "../lib/timeline";
import translations from "../data/translations";

const lookupFor = (locale) => (path) => {
  let result = translations[locale];
  for (const key of path.split(".")) {
    result = result?.[key];
  }
  return result || path;
};

const FIXED_NOW = new Date(2027, 0, 15); // January 2027

const experience = (overrides = {}) => ({
  id: "role",
  role: "Developer",
  company: "Acme",
  location: "Remote",
  period: {
    start: { month: "February", year: 2021 },
    end: { month: "August", year: 2026 },
  },
  ...overrides,
});

const timelineFor = (experiences, locale = "en", now = FIXED_NOW) =>
  buildTimeline(experiences, lookupFor(locale), now);

describe("Experience timeline module", () => {
  test("groups consecutive roles by company and keeps non-consecutive ones separate", () => {
    const experiences = [
      experience({ id: "a1", company: "Acme" }),
      experience({ id: "a2", company: "Acme" }),
      experience({ id: "b1", company: "Beta" }),
      experience({ id: "a3", company: "Acme" }),
    ];

    const timeline = timelineFor(experiences);

    expect(timeline.map((group) => group.company)).toEqual([
      "Acme",
      "Beta",
      "Acme",
    ]);
    expect(timeline.map((group) => group.roles.length)).toEqual([2, 1, 1]);
    expect(
      timeline.flatMap((group) =>
        group.roles.map((role) => ({
          id: role.experience.id,
          index: role.index,
        }))
      )
    ).toEqual([
      { id: "a1", index: 0 },
      { id: "a2", index: 1 },
      { id: "b1", index: 2 },
      { id: "a3", index: 3 },
    ]);
  });

  test("merges the group period from earliest start to latest end", () => {
    const timeline = timelineFor([
      experience({
        id: "later",
        period: {
          start: { month: "February", year: 2021 },
          end: { month: "August", year: 2026 },
        },
      }),
      experience({
        id: "earlier",
        period: {
          start: { month: "October", year: 2020 },
          end: { month: "November", year: 2020 },
        },
      }),
    ]);

    expect(timeline).toHaveLength(1);
    const [group] = timeline;
    expect(group.periodLabel).toBe("October 2020 - August 2026");
    expect(group.durationLabel).toBe("5 years 10 months");
    expect(group.current).toBe(false);

    // Each role keeps its own localized period and duration.
    expect(group.roles[0].periodLabel).toBe("February 2021 - August 2026");
    expect(group.roles[0].durationLabel).toBe("5 years 6 months");
    expect(group.roles[1].periodLabel).toBe("October 2020 - November 2020");
    expect(group.roles[1].durationLabel).toBe("1 month");
  });

  test("an open-ended role makes the grouped period and group current", () => {
    const timeline = timelineFor([
      experience({
        id: "old",
        period: {
          start: { month: "January", year: 2020 },
          end: { month: "March", year: 2021 },
        },
      }),
      experience({
        id: "current",
        period: {
          start: { month: "June", year: 2021 },
          end: "present",
        },
      }),
    ]);

    const [group] = timeline;
    expect(group.current).toBe(true);
    expect(group.periodLabel).toBe("January 2020 - Present");
    expect(group.durationLabel).toBe("7 years");
    expect(group.roles[0].current).toBe(false);
    expect(group.roles[1].current).toBe(true);
    expect(group.roles[1].periodLabel).toBe("June 2021 - Present");
  });

  test("computes the duration of an open-ended role from the injected clock", () => {
    const experiences = [
      experience({
        period: {
          start: { month: "January", year: 2024 },
          end: "present",
        },
      }),
    ];

    expect(timelineFor(experiences, "en", new Date(2025, 2, 10))[0].roles[0].durationLabel).toBe(
      "1 year 2 months"
    );
    expect(timelineFor(experiences, "en", new Date(2026, 2, 10))[0].roles[0].durationLabel).toBe(
      "2 years 2 months"
    );
    // Same month as start still counts as one month.
    expect(timelineFor(experiences, "en", new Date(2024, 0, 20))[0].roles[0].durationLabel).toBe(
      "1 month"
    );
  });

  test("formats singular, plural and minimum-one-month durations", () => {
    const durationFor = (start, end) =>
      timelineFor([
        experience({ period: { start, end } }),
      ])[0].roles[0].durationLabel;

    expect(
      durationFor(
        { month: "January", year: 2024 },
        { month: "February", year: 2024 }
      )
    ).toBe("1 month");
    expect(
      durationFor(
        { month: "January", year: 2024 },
        { month: "March", year: 2024 }
      )
    ).toBe("2 months");
    expect(
      durationFor(
        { month: "January", year: 2023 },
        { month: "January", year: 2024 }
      )
    ).toBe("1 year");
    expect(
      durationFor(
        { month: "January", year: 2022 },
        { month: "January", year: 2024 }
      )
    ).toBe("2 years");
    expect(
      durationFor(
        { month: "January", year: 2023 },
        { month: "February", year: 2024 }
      )
    ).toBe("1 year 1 month");
    // An end before the start falls back to the minimum of one month.
    expect(
      durationFor(
        { month: "March", year: 2024 },
        { month: "January", year: 2024 }
      )
    ).toBe("1 month");
  });

  test("localizes months, present, durations and location for every locale", () => {
    const experiences = [
      experience({
        location: "Remote",
        period: {
          start: { month: "February", year: 2021 },
          end: { month: "August", year: 2026 },
        },
      }),
      experience({
        location: "Remote",
        period: {
          start: { month: "February", year: 2024 },
          end: "present",
        },
      }),
    ];

    const english = timelineFor(experiences, "en");
    expect(english[0].periodLabel).toBe("February 2021 - Present");
    expect(english[0].durationLabel).toBe("5 years 11 months");
    expect(english[0].locationLabel).toBe("Remote");
    expect(english[0].roles[0].periodLabel).toBe("February 2021 - August 2026");
    expect(english[0].roles[0].durationLabel).toBe("5 years 6 months");

    const spanish = timelineFor(experiences, "es");
    expect(spanish[0].periodLabel).toBe("Febrero 2021 - Presente");
    expect(spanish[0].durationLabel).toBe("5 años 11 meses");
    expect(spanish[0].locationLabel).toBe("En remoto");
    expect(spanish[0].roles[0].periodLabel).toBe("Febrero 2021 - Agosto 2026");
    expect(spanish[0].roles[0].durationLabel).toBe("5 años 6 meses");

    const catalan = timelineFor(experiences, "ca");
    expect(catalan[0].periodLabel).toBe("Febrer 2021 - Actual");
    expect(catalan[0].durationLabel).toBe("5 anys 11 mesos");
    expect(catalan[0].locationLabel).toBe("En remot");
    expect(catalan[0].roles[0].periodLabel).toBe("Febrer 2021 - Agost 2026");
    expect(catalan[0].roles[0].durationLabel).toBe("5 anys 6 mesos");
  });

  test("falls back to the raw location when the lookup has no translation", () => {
    const [group] = timelineFor([experience({ location: "Atlantis" })]);
    expect(group.locationLabel).toBe("Atlantis");
  });

  test("malformed periods render empty labels and do not participate in the merge", () => {
    const malformed = [
      experience({ id: "missing", company: "Acme", period: undefined }),
      experience({
        id: "bad-month",
        company: "Acme",
        period: {
          start: { month: "Smarch", year: 2020 },
          end: { month: "August", year: 2026 },
        },
      }),
      experience({
        id: "bad-year",
        company: "Acme",
        period: {
          start: { month: "January", year: "2020" },
          end: "present",
        },
      }),
      experience({
        id: "fractional-year",
        company: "Acme",
        period: {
          start: { month: "January", year: 2020.5 },
          end: { month: "January", year: 2021 },
        },
      }),
      experience({
        id: "no-end",
        company: "Acme",
        period: { start: { month: "January", year: 2020 } },
      }),
    ];

    const [group] = timelineFor(malformed);
    expect(group).toMatchObject({
      company: "Acme",
      current: false,
      periodLabel: "",
      durationLabel: "",
    });
    expect(group.roles).toHaveLength(5);
    group.roles.forEach((role) => {
      expect(role).toMatchObject({
        current: false,
        periodLabel: "",
        durationLabel: "",
      });
    });

    const [mixed] = timelineFor([
      ...malformed,
      experience({
        id: "valid",
        company: "Acme",
        period: {
          start: { month: "October", year: 2020 },
          end: { month: "November", year: 2020 },
        },
      }),
    ]);
    expect(mixed.periodLabel).toBe("October 2020 - November 2020");
    expect(mixed.durationLabel).toBe("1 month");
    expect(mixed.current).toBe(false);
    expect(mixed.roles[5].periodLabel).toBe("October 2020 - November 2020");
  });

  test("returns an empty timeline for an empty or missing experience list", () => {
    expect(timelineFor([])).toEqual([]);
    expect(buildTimeline(undefined, lookupFor("en"), FIXED_NOW)).toEqual([]);
  });
});
