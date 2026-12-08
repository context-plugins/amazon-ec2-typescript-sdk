import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The period used for the network performance request. */
export const PeriodDataResponse = {
  FiveMinutes: "five-minutes",
  FifteenMinutes: "fifteen-minutes",
  OneHour: "one-hour",
  ThreeHours: "three-hours",
  OneDay: "one-day",
  OneWeek: "one-week",
} as const;
export type PeriodDataResponse = (typeof PeriodDataResponse)[keyof typeof PeriodDataResponse] | (string & {});

export const periodDataResponseSchema: EnumSchema<PeriodDataResponse> =
  s.enumOf<PeriodDataResponse>(PeriodDataResponse);
