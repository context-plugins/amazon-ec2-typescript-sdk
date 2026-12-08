import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the requested modification. For a description of each possible value, see the
 * adjustmentStatus field of the CapacityReservation data type.
 */
export const AdjustmentStatusModifyCapacityReservationResult = {
  Requested: "requested",
  Applied: "applied",
  Rejected: "rejected",
} as const;
export type AdjustmentStatusModifyCapacityReservationResult =
  | (typeof AdjustmentStatusModifyCapacityReservationResult)[keyof typeof AdjustmentStatusModifyCapacityReservationResult]
  | (string & {});

export const adjustmentStatusModifyCapacityReservationResultSchema: EnumSchema<AdjustmentStatusModifyCapacityReservationResult> =
  s.enumOf<AdjustmentStatusModifyCapacityReservationResult>(AdjustmentStatusModifyCapacityReservationResult);
