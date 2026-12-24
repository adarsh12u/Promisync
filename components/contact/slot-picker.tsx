"use client";

import { useState, useSyncExternalStore } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import {
  MONTHS,
  addDays,
  bookingRange,
  firstBookableDay,
  formatDay,
  formatSlot,
  formatTime,
  isBookableDay,
  monthGrid,
  slotGroups,
} from "@/lib/booking-slots";
import { cn } from "@/lib/utils";

const HOUR_MS = 60 * 60 * 1000;
const focusRing =
  "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-primary";
const navButton =
  "flex size-9 cursor-pointer items-center justify-center rounded-md border border-border bg-bg-card text-text-primary transition-colors hover:border-brand-primary hover:text-brand-primary disabled:cursor-not-allowed disabled:border-transparent disabled:bg-transparent disabled:text-text-muted disabled:opacity-40";

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 60_000);
  return () => clearInterval(timer);
}
const currentHour = () => Math.floor(Date.now() / HOUR_MS) * HOUR_MS;

/** The slot in the visitor's own time zone, or null when they are on Indian time. */
function visitorTime(slot: string) {
  const date = new Date(`${slot}:00+05:30`);
  if (date.getTimezoneOffset() === -330) return null;
  return date.toLocaleString(undefined, {
    weekday: "short",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  });
}

export function SlotPicker({
  renderedAt,
  error,
  onPick,
}: {
  /** When the page was built, so the server and browser first show the same days. */
  renderedAt: number;
  error?: string;
  onPick: () => void;
}) {
  const now = useSyncExternalStore(subscribe, currentHour, () => renderedAt);
  const [pickedDay, setPickedDay] = useState<string | null>(null);
  const [pickedMonth, setPickedMonth] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);

  const day =
    pickedDay && isBookableDay(pickedDay, now)
      ? pickedDay
      : firstBookableDay(now);
  const month = pickedMonth ?? day.slice(0, 7);
  const { first, last } = bookingRange(now);
  const [year, monthNumber] = month.split("-");
  const slot = time ? `${day}T${time}` : "";
  const localTime = slot ? visitorTime(slot) : null;

  return (
    <fieldset
      className="flex flex-col gap-2"
      aria-describedby={error ? "slot-error" : undefined}
    >
      <legend className="mb-2 text-sm font-semibold tracking-[0.1px] text-text-primary">
        2. Pick a date and time
      </legend>
      <input type="hidden" name="slot" value={slot} />

      <div
        className={cn(
          "overflow-hidden rounded-lg border bg-bg-secondary",
          error ? "border-red-700 dark:border-red-400" : "border-border"
        )}
      >
        <div className="grid sm:grid-cols-2">
          <div className="border-b border-border p-4 sm:border-r sm:border-b-0">
            <div className="mb-3 flex items-center justify-between">
              <button
                type="button"
                aria-label="Previous month"
                disabled={month <= first.slice(0, 7)}
                onClick={() =>
                  setPickedMonth(addDays(`${month}-01`, -1).slice(0, 7))
                }
                className={navButton}
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </button>
              <p
                aria-live="polite"
                className="font-heading text-base font-semibold text-text-primary"
              >
                {MONTHS[Number(monthNumber) - 1]} {year}
              </p>
              <button
                type="button"
                aria-label="Next month"
                disabled={month >= last.slice(0, 7)}
                onClick={() =>
                  setPickedMonth(addDays(`${month}-28`, 4).slice(0, 7))
                }
                className={navButton}
              >
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
            </div>

            <div
              aria-hidden="true"
              className="mb-1 grid grid-cols-7 text-center text-xs font-semibold text-text-secondary"
            >
              {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((name) => (
                <span key={name} className="py-1">
                  {name}
                </span>
              ))}
            </div>
            <div
              key={month}
              role="radiogroup"
              aria-label="Date"
              className="grid grid-cols-7 gap-y-1 motion-safe:animate-[rise_0.3s_ease-out]"
            >
              {monthGrid(month).map((date, index) => {
                if (!date) return <span key={`blank-${index}`} />;
                const open = isBookableDay(date, now);
                return (
                  <label
                    key={date}
                    className={cn(
                      "relative mx-auto flex size-10 items-center justify-center rounded-md text-sm font-semibold tabular-nums transition-colors",
                      open
                        ? "cursor-pointer text-text-primary hover:bg-surface-variant has-checked:bg-brand-primary has-checked:text-on-brand has-checked:shadow-sm"
                        : "cursor-not-allowed font-normal text-text-muted opacity-45",
                      focusRing
                    )}
                  >
                    <input
                      type="radio"
                      name="slot-day"
                      value={date}
                      aria-label={formatDay(date)}
                      checked={date === day}
                      disabled={!open}
                      onChange={() => {
                        setPickedDay(date);
                        setPickedMonth(month);
                      }}
                      className="sr-only"
                    />
                    <span aria-hidden="true">{Number(date.slice(8))}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <div
            role="radiogroup"
            aria-label={`Time on ${formatDay(day)}`}
            className="flex flex-col gap-3 p-4"
          >
            <p className="flex min-h-9 flex-wrap items-center justify-between gap-x-2 text-sm font-semibold text-text-primary">
              {formatDay(day)}
              <span className="text-xs font-normal text-text-secondary">
                Indian time (IST)
              </span>
            </p>
            {slotGroups.map((group) => (
              <div key={group.label} className="flex flex-col gap-1.5">
                <span className="text-xs text-text-secondary">
                  {group.label}
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {group.times.map((option) => (
                    <label
                      key={option}
                      className={cn(
                        "relative flex h-9 cursor-pointer items-center justify-center rounded-md border border-border bg-bg-card text-xs font-semibold whitespace-nowrap tabular-nums text-text-primary transition-colors hover:border-brand-primary has-checked:border-brand-primary has-checked:bg-brand-primary has-checked:text-on-brand has-checked:shadow-sm",
                        focusRing
                      )}
                    >
                      <input
                        type="radio"
                        name="slot-time"
                        value={option}
                        checked={option === time}
                        onChange={() => {
                          setTime(option);
                          onPick();
                        }}
                        className="sr-only"
                      />
                      {formatTime(option)}
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <p
          aria-live="polite"
          className={cn(
            "flex items-center gap-2.5 border-t border-border px-4 py-3 text-[13px] leading-5",
            slot
              ? "bg-surface-variant text-text-primary"
              : "text-text-secondary"
          )}
        >
          <CalendarDays
            className="size-4 shrink-0 text-brand-primary"
            aria-hidden="true"
          />
          {slot ? (
            <span>
              <strong className="font-semibold">{formatSlot(slot)}</strong>
              {" · 30 minutes"}
              {localTime && ` (${localTime} for you)`}
            </span>
          ) : (
            "Choose a time to see your booking here."
          )}
        </p>
      </div>

      {error && (
        <p
          id="slot-error"
          role="alert"
          className="text-[13px] leading-5 text-red-700 dark:text-red-400"
        >
          {error}
        </p>
      )}
    </fieldset>
  );
}
