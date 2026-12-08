import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The result of the attached EBS status check. */
export const StatusEbsStatusDetails = {
  Passed: "passed",
  Failed: "failed",
  InsufficientData: "insufficient-data",
  Initializing: "initializing",
} as const;
export type StatusEbsStatusDetails =
  | (typeof StatusEbsStatusDetails)[keyof typeof StatusEbsStatusDetails]
  | (string & {});

export const statusEbsStatusDetailsSchema: EnumSchema<StatusEbsStatusDetails> =
  s.enumOf<StatusEbsStatusDetails>(StatusEbsStatusDetails);
