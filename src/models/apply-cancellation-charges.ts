import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the cancellation charge type to apply when cancelling a future-dated Capacity
 * Reservation during its commitment duration. Possible values include commitment-wind-down, which
 * continues billing for the remaining commitment duration without delivering capacity.
 */
export const ApplyCancellationCharges = {
  CommitmentWindDown: "commitment-wind-down",
} as const;
export type ApplyCancellationCharges =
  | (typeof ApplyCancellationCharges)[keyof typeof ApplyCancellationCharges]
  | (string & {});

export const applyCancellationChargesSchema: EnumSchema<ApplyCancellationCharges> =
  s.enumOf<ApplyCancellationCharges>(ApplyCancellationCharges);
