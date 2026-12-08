import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The day on which the time range ends. */
export const EndWeekDay = {
  Sunday: "sunday",
  Monday: "monday",
  Tuesday: "tuesday",
  Wednesday: "wednesday",
  Thursday: "thursday",
  Friday: "friday",
  Saturday: "saturday",
} as const;
export type EndWeekDay = (typeof EndWeekDay)[keyof typeof EndWeekDay] | (string & {});

export const endWeekDaySchema: EnumSchema<EndWeekDay> = s.enumOf<EndWeekDay>(EndWeekDay);
