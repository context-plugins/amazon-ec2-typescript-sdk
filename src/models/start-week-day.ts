import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The day on which the time range begins. */
export const StartWeekDay = {
  Sunday: "sunday",
  Monday: "monday",
  Tuesday: "tuesday",
  Wednesday: "wednesday",
  Thursday: "thursday",
  Friday: "friday",
  Saturday: "saturday",
} as const;
export type StartWeekDay = (typeof StartWeekDay)[keyof typeof StartWeekDay] | (string & {});

export const startWeekDaySchema: EnumSchema<StartWeekDay> = s.enumOf<StartWeekDay>(StartWeekDay);
