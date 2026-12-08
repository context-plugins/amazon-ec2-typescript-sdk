import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status. */
export const StatusInstanceStatusSummary = {
  Ok: "ok",
  Impaired: "impaired",
  InsufficientData: "insufficient-data",
  NotApplicable: "not-applicable",
  Initializing: "initializing",
} as const;
export type StatusInstanceStatusSummary =
  | (typeof StatusInstanceStatusSummary)[keyof typeof StatusInstanceStatusSummary]
  | (string & {});

export const statusInstanceStatusSummarySchema: EnumSchema<StatusInstanceStatusSummary> =
  s.enumOf<StatusInstanceStatusSummary>(StatusInstanceStatusSummary);
