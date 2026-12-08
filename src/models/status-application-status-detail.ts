import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the individual application status check. Possible values: passed – The check
 * reached its success threshold. failed – The check reached its failure threshold. initializing –
 * The check is initializing or has not reached a success or failure threshold. insufficient-data –
 * The check does not have enough data to determine a result. not-applicable – The check does not
 * apply to the instance. This value reflects the check result and is not affected by aggregation or
 * suppression.
 */
export const StatusApplicationStatusDetail = {
  Passed: "passed",
  Failed: "failed",
  Initializing: "initializing",
  InsufficientData: "insufficient-data",
  NotApplicable: "not-applicable",
} as const;
export type StatusApplicationStatusDetail =
  | (typeof StatusApplicationStatusDetail)[keyof typeof StatusApplicationStatusDetail]
  | (string & {});

export const statusApplicationStatusDetailSchema: EnumSchema<StatusApplicationStatusDetail> =
  s.enumOf<StatusApplicationStatusDetail>(StatusApplicationStatusDetail);
