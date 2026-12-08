import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status. */
export const StatusWithoutSuppressed = {
  Ok: "ok",
  Impaired: "impaired",
  InsufficientData: "insufficient-data",
  NotApplicable: "not-applicable",
  Initializing: "initializing",
} as const;
export type StatusWithoutSuppressed =
  | (typeof StatusWithoutSuppressed)[keyof typeof StatusWithoutSuppressed]
  | (string & {});

export const statusWithoutSuppressedSchema: EnumSchema<StatusWithoutSuppressed> =
  s.enumOf<StatusWithoutSuppressed>(StatusWithoutSuppressed);
