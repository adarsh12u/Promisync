const TIMES = ["14:30", "16:00", "10:00"];

/** The next three working days (UTC), skipping weekends, Dec 25 and Jan 1. */
export function getUpcomingSlots(from = new Date()) {
  const day = new Date(
    Date.UTC(from.getUTCFullYear(), from.getUTCMonth(), from.getUTCDate())
  );
  const slots: { date: string; time: string }[] = [];

  while (slots.length < TIMES.length) {
    day.setUTCDate(day.getUTCDate() + 1);
    const weekend = day.getUTCDay() === 0 || day.getUTCDay() === 6;
    const monthDay = day.toISOString().slice(5, 10);
    if (weekend || monthDay === "12-25" || monthDay === "01-01") continue;
    slots.push({
      date: day.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        timeZone: "UTC",
      }),
      time: `${TIMES[slots.length]} UTC`,
    });
  }
  return slots;
}
