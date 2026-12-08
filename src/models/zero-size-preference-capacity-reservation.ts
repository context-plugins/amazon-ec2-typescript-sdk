import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The zero-size preference configured for the interruptible Capacity Reservation. A value of retain
 * keeps the interruptible Capacity Reservation active at zero capacity when you reduce its
 * allocation to zero. A value of default cancels the interruptible Capacity Reservation when you
 * reduce its allocation to zero.
 */
export const ZeroSizePreferenceCapacityReservation = {
  Retain: "retain",
  Default: "default",
} as const;
export type ZeroSizePreferenceCapacityReservation =
  | (typeof ZeroSizePreferenceCapacityReservation)[keyof typeof ZeroSizePreferenceCapacityReservation]
  | (string & {});

export const zeroSizePreferenceCapacityReservationSchema: EnumSchema<ZeroSizePreferenceCapacityReservation> =
  s.enumOf<ZeroSizePreferenceCapacityReservation>(ZeroSizePreferenceCapacityReservation);
