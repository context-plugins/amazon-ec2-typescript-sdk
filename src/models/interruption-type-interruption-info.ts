import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The interruption type that determines how instances are terminated when capacity is reclaimed.
 */
export const InterruptionTypeInterruptionInfo = {
  Adhoc: "adhoc",
} as const;
export type InterruptionTypeInterruptionInfo =
  | (typeof InterruptionTypeInterruptionInfo)[keyof typeof InterruptionTypeInterruptionInfo]
  | (string & {});

export const interruptionTypeInterruptionInfoSchema: EnumSchema<InterruptionTypeInterruptionInfo> =
  s.enumOf<InterruptionTypeInterruptionInfo>(InterruptionTypeInterruptionInfo);
