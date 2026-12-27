/**
 * Pure experience timeline builder.
 *
 * Takes localized experience entries, a translation lookup and the current
 * date (injected, never read from the wall clock here), and returns
 * display-ready company groups with localized periods and durations.
 */

const MONTH_INDEX = {
  January: 0,
  February: 1,
  March: 2,
  April: 3,
  May: 4,
  June: 5,
  July: 6,
  August: 7,
  September: 8,
  October: 9,
  November: 10,
  December: 11,
};

const isPlainObject = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value);

const isValidMonthYear = (value) =>
  isPlainObject(value) &&
  Object.prototype.hasOwnProperty.call(MONTH_INDEX, value.month) &&
  typeof value.year === "number" &&
  Number.isInteger(value.year);

const isPresent = (end) => end === "present";

const isValidPeriod = (period) =>
  isPlainObject(period) &&
  isValidMonthYear(period.start) &&
  (isPresent(period.end) || isValidMonthYear(period.end));

const toMonthIndex = ({ year, month }) => year * 12 + MONTH_INDEX[month];

const formatMonthYear = ({ month, year }, lookup) =>
  `${lookup(`months.${month}`)} ${year}`;

const formatPeriod = (period, lookup) => {
  if (!isValidPeriod(period)) return "";
  const endLabel = isPresent(period.end)
    ? lookup("present")
    : formatMonthYear(period.end, lookup);
  return `${formatMonthYear(period.start, lookup)} - ${endLabel}`;
};

const formatDuration = (period, lookup, now) => {
  if (!isValidPeriod(period)) return "";
  const startIndex = toMonthIndex(period.start);
  const endIndex = isPresent(period.end)
    ? now.getFullYear() * 12 + now.getMonth()
    : toMonthIndex(period.end);
  let months = endIndex - startIndex;
  if (months < 1) months = 1;
  const yrs = Math.floor(months / 12);
  const mos = months % 12;
  const d = (key) => lookup(`duration.${key}`);
  if (yrs === 0) return `${mos} ${mos !== 1 ? d("mons") : d("mon")}`;
  if (mos === 0) return `${yrs} ${yrs !== 1 ? d("yrs") : d("yr")}`;
  return `${yrs} ${yrs !== 1 ? d("yrs") : d("yr")} ${mos} ${
    mos !== 1 ? d("mons") : d("mon")
  }`;
};

const mergePeriods = (periods) => {
  const valid = periods.filter(isValidPeriod);
  if (valid.length === 0) return null;
  const start = valid.reduce((earliest, period) =>
    toMonthIndex(period.start) <= toMonthIndex(earliest.start)
      ? period
      : earliest
  ).start;
  const end = valid.some((period) => isPresent(period.end))
    ? "present"
    : valid.reduce((latest, period) =>
        toMonthIndex(period.end) >= toMonthIndex(latest.end)
          ? period
          : latest
      ).end;
  return { start, end };
};

const translateLocation = (location, lookup) => {
  if (!location) return "";
  const key = `locations.${location}`;
  const translated = lookup(key);
  return !translated || translated === key ? location : translated;
};

export const buildTimeline = (experiences, lookup, now) => {
  const grouped = [];

  (experiences || []).forEach((experience, index) => {
    const valid = isValidPeriod(experience.period);
    const role = {
      index,
      experience,
      current: valid && isPresent(experience.period.end),
      periodLabel: valid ? formatPeriod(experience.period, lookup) : "",
      durationLabel: valid
        ? formatDuration(experience.period, lookup, now)
        : "",
    };

    const lastGroup = grouped[grouped.length - 1];
    if (lastGroup && lastGroup.company === experience.company) {
      lastGroup.roles.push(role);
    } else {
      grouped.push({
        company: experience.company,
        location: experience.location,
        roles: [role],
      });
    }
  });

  return grouped.map((group) => {
    const merged = mergePeriods(
      group.roles.map((role) => role.experience.period)
    );
    return {
      company: group.company,
      locationLabel: translateLocation(group.location, lookup),
      current: group.roles.some((role) => role.current),
      periodLabel: merged ? formatPeriod(merged, lookup) : "",
      durationLabel: merged ? formatDuration(merged, lookup, now) : "",
      roles: group.roles,
    };
  });
};
