/** Consultation times are offered in Indian time (IST), which has no daylight saving. */
const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_DAYS_AHEAD = 60;
/** Month-day of the holidays when no consultations are offered. */
const HOLIDAYS = ["01-01", "01-26", "08-15", "10-02", "12-25"];

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** Start times of the 30-minute slots, Monday to Friday. */
export const slotGroups = [
  { label: "Morning", times: ["10:00", "10:30", "11:00", "11:30"] },
  {
    label: "Afternoon",
    times: ["12:00", "12:30", "14:00", "14:30", "15:00", "15:30"],
  },
  { label: "Evening", times: ["16:00", "16:30", "17:00", "17:30"] },
] as const;

const allTimes: string[] = slotGroups.flatMap((group) => [...group.times]);

// Days are "YYYY-MM-DD" strings, so they compare and sort as text.
const parseDay = (day: string) => new Date(`${day}T00:00:00Z`);

export function addDays(day: string, count: number) {
  return new Date(parseDay(day).getTime() + count * DAY_MS)
    .toISOString()
    .slice(0, 10);
}

/** The first and last days that can be booked: tomorrow (IST) to 60 days ahead. */
export function bookingRange(now: number) {
  const today = new Date(now + IST_OFFSET_MS).toISOString().slice(0, 10);
  return { first: addDays(today, 1), last: addDays(today, MAX_DAYS_AHEAD) };
}

export function isBookableDay(day: string, now: number) {
  const date = parseDay(day);
  if (Number.isNaN(date.getTime())) return false;
  if (date.toISOString().slice(0, 10) !== day) return false;

  const { first, last } = bookingRange(now);
  const weekend = date.getUTCDay() === 0 || date.getUTCDay() === 6;
  return (
    day >= first && day <= last && !weekend && !HOLIDAYS.includes(day.slice(5))
  );
}

export function firstBookableDay(now: number) {
  let day = bookingRange(now).first;
  while (!isBookableDay(day, now)) day = addDays(day, 1);
  return day;
}

/** A slot is "YYYY-MM-DDTHH:MM" in IST. */
export function isBookableSlot(slot: string, now: number) {
  const [day, time, ...rest] = slot.split("T");
  return !rest.length && allTimes.includes(time) && isBookableDay(day, now);
}

/** The days of a "YYYY-MM" month, with nulls so the first week starts on Monday. */
export function monthGrid(month: string): (string | null)[] {
  const first = `${month}-01`;
  const blanks = (parseDay(first).getUTCDay() + 6) % 7;
  const grid: (string | null)[] = Array(blanks).fill(null);
  for (let day = first; day.startsWith(month); day = addDays(day, 1)) {
    grid.push(day);
  }
  return grid;
}

export function formatDay(day: string) {
  const date = parseDay(day);
  const month = MONTHS[date.getUTCMonth()].slice(0, 3);
  return `${WEEKDAYS[date.getUTCDay()]}, ${date.getUTCDate()} ${month} ${date.getUTCFullYear()}`;
}

export function formatTime(time: string) {
  const [hour, minute] = time.split(":");
  return `${Number(hour) % 12 || 12}:${minute} ${Number(hour) < 12 ? "AM" : "PM"}`;
}

export function formatSlot(slot: string) {
  const [day, time] = slot.split("T");
  return `${formatDay(day)}, ${formatTime(time)} IST`;
}
