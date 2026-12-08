import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies how Amazon EC2 handles the interruptible Capacity Reservation when you reduce its
 * allocation to zero instances. A value of retain keeps the interruptible Capacity Reservation
 * active at zero capacity so that you can allocate instances to it again later. A value of default
 * cancels the interruptible Capacity Reservation and returns the capacity to your source Capacity
 * Reservation.
 */
export const ZeroSizePreference = {
  Retain: "retain",
  Default: "default",
} as const;
export type ZeroSizePreference = (typeof ZeroSizePreference)[keyof typeof ZeroSizePreference] | (string & {});

export const zeroSizePreferenceSchema: EnumSchema<ZeroSizePreference> =
  s.enumOf<ZeroSizePreference>(ZeroSizePreference);
