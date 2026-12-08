import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status. */
export const StatusInstanceStatusDetails = {
  Passed: "passed",
  Failed: "failed",
  InsufficientData: "insufficient-data",
  Initializing: "initializing",
} as const;
export type StatusInstanceStatusDetails =
  | (typeof StatusInstanceStatusDetails)[keyof typeof StatusInstanceStatusDetails]
  | (string & {});

export const statusInstanceStatusDetailsSchema: EnumSchema<StatusInstanceStatusDetails> =
  s.enumOf<StatusInstanceStatusDetails>(StatusInstanceStatusDetails);
