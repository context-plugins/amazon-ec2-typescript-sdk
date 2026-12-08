import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the most recent modification to the Capacity Reservation. A Capacity Reservation
 * can have one of the following adjustment statuses: requested - The modification was requested and
 * is being processed. applied - The modification was applied to the Capacity Reservation. rejected
 * - The modification was not applied and the Capacity Reservation keeps its existing configuration.
 * This field is not returned if the Capacity Reservation has never been modified.
 */
export const AdjustmentStatus = {
  Requested: "requested",
  Applied: "applied",
  Rejected: "rejected",
} as const;
export type AdjustmentStatus = (typeof AdjustmentStatus)[keyof typeof AdjustmentStatus] | (string & {});

export const adjustmentStatusSchema: EnumSchema<AdjustmentStatus> =
  s.enumOf<AdjustmentStatus>(AdjustmentStatus);
