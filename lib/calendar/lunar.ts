import type { LunarDate, LunarMonthInfo, LunarYearInfo, SolarDate } from "./types";
import { yearCanChi, napAmOf } from "./canchi";
import { jdFromDate, jdToDate } from "./jd";

export { jdFromDate, jdToDate } from "./jd";

/**
 * Vietnamese lunar calendar conversion.
 *
 * Algorithm: Hồ Ngọc Đức's astronomical algorithm for the Vietnamese
 * calendar (new-moon and sun-longitude calculations evaluated at
 * UTC+7). This is real computed data — never mock data.
 *
 * Verified in tests/calendar.test.ts against Tết 2024–2028, the leap
 * 6th month of 2025 and 14/12/2026 = 6/11 Bính Ngọ.
 */

export const VIETNAM_TIME_ZONE = "Asia/Ho_Chi_Minh";
const TIME_ZONE_OFFSET = 7; // UTC+7, no daylight saving in Vietnam

const PI = Math.PI;

function int(value: number): number {
  return Math.floor(value);
}

/** Julian day number of the k-th new moon at the given timezone. */
function getNewMoonDay(k: number, timeZone: number): number {
  const t = k / 1236.85;
  const t2 = t * t;
  const t3 = t2 * t;
  let jd1 =
    2415020.75933 +
    29.53058868 * k +
    0.0001178 * t2 -
    0.000000155 * t3;
  jd1 += 0.00033 * Math.sin((166.56 + 132.87 * t - 0.009173 * t2) * (PI / 180));
  const m = 359.2242 + 29.10535608 * k - 0.0000333 * t2 - 0.00000347 * t3;
  const mpr = 306.0253 + 385.81691806 * k + 0.0107306 * t2 + 0.00001236 * t3;
  const f = 21.2964 + 390.67050646 * k - 0.0016528 * t2 - 0.00000239 * t3;
  const c1 =
    (0.1734 - 0.000393 * t) * Math.sin(m * (PI / 180)) +
    0.0021 * Math.sin(2 * m * (PI / 180)) -
    0.4068 * Math.sin(mpr * (PI / 180)) +
    0.0161 * Math.sin(2 * mpr * (PI / 180)) -
    0.0004 * Math.sin(3 * mpr * (PI / 180)) +
    0.0104 * Math.sin(2 * f * (PI / 180)) -
    0.0051 * Math.sin((m + mpr) * (PI / 180)) -
    0.0074 * Math.sin((m - mpr) * (PI / 180)) +
    0.0004 * Math.sin((2 * f + m) * (PI / 180)) -
    0.0004 * Math.sin((2 * f - m) * (PI / 180)) -
    0.0006 * Math.sin((2 * f + mpr) * (PI / 180)) +
    0.001 * Math.sin((2 * f - mpr) * (PI / 180)) +
    0.0005 * Math.sin((2 * mpr + m) * (PI / 180));
  const deltaT =
    t < -11
      ? 0.001 + 0.000839 * t + 0.0002261 * t2 - 0.00000845 * t3 - 0.000000081 * t * t3
      : -0.000278 + 0.000265 * t + 0.000262 * t2;
  const jdNew = jd1 + c1 - deltaT;
  return int(jdNew + 0.5 + timeZone / 24);
}

/**
 * Sun longitude sector (0-11, each 30°) at the start of the given
 * Julian day in the given timezone. Used to locate lunar month 11
 * and leap months.
 */
function getSunLongitude(jdn: number, timeZone: number): number {
  const t = (jdn - 2451545.5 - timeZone / 24) / 36525;
  const t2 = t * t;
  const dr = PI / 180;
  const m = 357.5291 + 35999.0503 * t - 0.0001559 * t2 - 0.00000048 * t * t2;
  const l0 = 280.46645 + 36000.76983 * t + 0.0003032 * t2;
  const dl =
    (1.9146 - 0.004817 * t - 0.000014 * t2) * Math.sin(dr * m) +
    (0.019993 - 0.000101 * t) * Math.sin(dr * 2 * m) +
    0.00029 * Math.sin(dr * 3 * m);
  let longitude = (l0 + dl) * dr;
  longitude = longitude - PI * 2 * int(longitude / (PI * 2));
  return int(longitude / PI * 6);
}

/** Julian day of the start of lunar month 11 of the given solar year. */
function getLunarMonth11(year: number, timeZone: number): number {
  const off = jdFromDate(31, 12, year) - 2415021;
  const k = int(off / 29.530588853);
  let nm = getNewMoonDay(k, timeZone);
  const sunLong = getSunLongitude(nm, timeZone);
  if (sunLong >= 9) {
    nm = getNewMoonDay(k - 1, timeZone);
  }
  return nm;
}

/** Offset of the leap month after lunar month 11 starting at a11. */
function getLeapMonthOffset(a11: number, timeZone: number): number {
  const k = int((a11 - 2415021.076998695) / 29.530588853 + 0.5);
  let last = 0;
  let i = 1;
  let arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
  do {
    last = arc;
    i += 1;
    arc = getSunLongitude(getNewMoonDay(k + i, timeZone), timeZone);
  } while (arc !== last && i < 14);
  return i - 1;
}

/** Convert a solar (Gregorian) date to the Vietnamese lunar date. */
export function solarToLunar(solar: SolarDate): LunarDate {
  const timeZone = TIME_ZONE_OFFSET;
  const dayNumber = jdFromDate(solar.day, solar.month, solar.year);
  // Estimate the lunation index, then correct it so that
  // monthStart ≤ dayNumber < next new moon. A single fallback step is
  // not enough near some boundaries (e.g. 07/05/2054, 09/04/2062).
  let k = int((dayNumber - 2415021.076998695) / 29.530588853) + 1;
  let monthStart = getNewMoonDay(k, timeZone);
  while (monthStart > dayNumber) {
    k -= 1;
    monthStart = getNewMoonDay(k, timeZone);
  }
  let nextStart = getNewMoonDay(k + 1, timeZone);
  while (nextStart <= dayNumber) {
    k += 1;
    monthStart = nextStart;
    nextStart = getNewMoonDay(k + 1, timeZone);
  }
  let a11 = getLunarMonth11(solar.year, timeZone);
  let b11 = a11;
  let lunarYear: number;
  if (a11 >= monthStart) {
    lunarYear = solar.year;
    a11 = getLunarMonth11(solar.year - 1, timeZone);
  } else {
    lunarYear = solar.year + 1;
    b11 = getLunarMonth11(solar.year + 1, timeZone);
  }
  const lunarDay = dayNumber - monthStart + 1;
  const diff = int((monthStart - a11) / 29);
  let lunarMonth = diff + 11;
  let leap = false;
  if (b11 - a11 > 365) {
    const leapMonthDiff = getLeapMonthOffset(a11, timeZone);
    if (diff >= leapMonthDiff) {
      lunarMonth = diff + 10;
      if (diff === leapMonthDiff) {
        leap = true;
      }
    }
  }
  if (lunarMonth > 12) {
    lunarMonth -= 12;
  }
  if (lunarMonth >= 11 && diff < 4) {
    lunarYear -= 1;
  }
  return { day: lunarDay, month: lunarMonth, year: lunarYear, leap };
}

/**
 * Convert a lunar date to solar. Returns null when the lunar date
 * does not exist (e.g. day 30 of a 29-day month, or a leap month the
 * year does not have).
 */
export function lunarToSolar(lunar: LunarDate): SolarDate | null {
  const timeZone = TIME_ZONE_OFFSET;
  let a11: number;
  let b11: number;
  if (lunar.month < 11) {
    a11 = getLunarMonth11(lunar.year - 1, timeZone);
    b11 = getLunarMonth11(lunar.year, timeZone);
  } else {
    a11 = getLunarMonth11(lunar.year, timeZone);
    b11 = getLunarMonth11(lunar.year + 1, timeZone);
  }
  const k = int(0.5 + (a11 - 2415021.076998695) / 29.530588853);
  let off = lunar.month - 11;
  if (off < 0) {
    off += 12;
  }
  if (b11 - a11 > 365) {
    const leapOff = getLeapMonthOffset(a11, timeZone);
    let leapMonth = leapOff - 2;
    if (leapMonth < 0) {
      leapMonth += 12;
    }
    if (lunar.leap && lunar.month !== leapMonth) {
      return null;
    }
    if (lunar.leap || off >= leapOff) {
      off += 1;
    }
  } else if (lunar.leap) {
    return null;
  }
  const monthStart = getNewMoonDay(k + off, timeZone);
  const monthLength = getNewMoonDay(k + off + 1, timeZone) - monthStart;
  if (lunar.day > monthLength) {
    return null;
  }
  return jdToDate(monthStart + lunar.day - 1);
}

/** Leap month of a lunar year, or null when the year has none. */
export function leapMonthOfYear(year: number): number | null {
  for (let month = 1; month <= 12; month += 1) {
    if (lunarToSolar({ day: 1, month, year, leap: true })) {
      return month;
    }
  }
  return null;
}

/** Length (29/30) of a lunar month, or null if it does not exist. */
export function lunarMonthLength(month: number, year: number, leap: boolean): number | null {
  if (!lunarToSolar({ day: 1, month, year, leap })) return null;
  // Lunar months have 29 or 30 days; probe whether day 30 exists.
  return lunarToSolar({ day: 30, month, year, leap }) ? 30 : 29;
}

/** Full structure of a lunar year: Tết date, leap month, month table. */
export function lunarYearInfo(year: number): LunarYearInfo {
  const tet = lunarToSolar({ day: 1, month: 1, year, leap: false });
  if (!tet) {
    throw new Error(`Cannot compute Tết for lunar year ${year}`);
  }
  const leapMonth = leapMonthOfYear(year);
  const months: LunarMonthInfo[] = [];
  let totalDays = 0;
  for (let month = 1; month <= 12; month += 1) {
    const variants = leapMonth === month ? [false, true] : [false];
    for (const leap of variants) {
      const firstSolar = lunarToSolar({ day: 1, month, year, leap });
      const fullMoonSolar = lunarToSolar({ day: 15, month, year, leap });
      const days = lunarMonthLength(month, year, leap);
      if (!firstSolar || !fullMoonSolar || !days) continue;
      months.push({ month, leap, days, firstSolar, fullMoonSolar });
      totalDays += days;
    }
  }
  const canChi = yearCanChi(year);
  return {
    year,
    canChi,
    napAm: napAmOf(canChi),
    tet,
    leapMonth,
    totalDays,
    months,
  };
}

/** Today's calendar date in Vietnam, regardless of server timezone. */
export function todayInVietnam(now: Date = new Date()): SolarDate {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: VIETNAM_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? "0");
  return { day: get("day"), month: get("month"), year: get("year") };
}

/** Current hour (0-23) in Vietnam. */
export function currentHourInVietnam(now: Date = new Date()): number {
  const value = new Intl.DateTimeFormat("en-GB", {
    timeZone: VIETNAM_TIME_ZONE,
    hour: "2-digit",
    hourCycle: "h23",
  }).format(now);
  return Number(value) % 24;
}

export function addDays(solar: SolarDate, amount: number): SolarDate {
  return jdToDate(jdFromDate(solar.day, solar.month, solar.year) + amount);
}

export function diffDays(from: SolarDate, to: SolarDate): number {
  return (
    jdFromDate(to.day, to.month, to.year) -
    jdFromDate(from.day, from.month, from.year)
  );
}

export function weekdayOf(solar: SolarDate): number {
  // Julian day 0 was a Monday; (jd + 1) % 7 gives 0 = Sunday.
  return (jdFromDate(solar.day, solar.month, solar.year) + 1) % 7;
}

export function isValidSolarDate(solar: SolarDate): boolean {
  if (solar.month < 1 || solar.month > 12 || solar.day < 1 || solar.day > 31) {
    return false;
  }
  const roundTrip = jdToDate(jdFromDate(solar.day, solar.month, solar.year));
  return (
    roundTrip.day === solar.day &&
    roundTrip.month === solar.month &&
    roundTrip.year === solar.year
  );
}
