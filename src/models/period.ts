import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The data aggregation time for the subscription. */
export const Period = {
  FiveMinutes: "five-minutes",
  FifteenMinutes: "fifteen-minutes",
  OneHour: "one-hour",
  ThreeHours: "three-hours",
  OneDay: "one-day",
  OneWeek: "one-week",
} as const;
export type Period = (typeof Period)[keyof typeof Period] | (string & {});

export const periodSchema: EnumSchema<Period> = s.enumOf<Period>(Period);
