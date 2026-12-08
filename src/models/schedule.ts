import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The frequency at which data exports are generated. */
export const Schedule = {
  Hourly: "hourly",
} as const;
export type Schedule = (typeof Schedule)[keyof typeof Schedule] | (string & {});

export const scheduleSchema: EnumSchema<Schedule> = s.enumOf<Schedule>(Schedule);
