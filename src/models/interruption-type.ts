import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of interruption policy applied to the interruptible reservation. */
export const InterruptionType = {
  Adhoc: "adhoc",
} as const;
export type InterruptionType = (typeof InterruptionType)[keyof typeof InterruptionType] | (string & {});

export const interruptionTypeSchema: EnumSchema<InterruptionType> =
  s.enumOf<InterruptionType>(InterruptionType);
