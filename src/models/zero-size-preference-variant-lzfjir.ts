import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the updated behavior for the interruptible Capacity Reservation when you reduce its
 * allocation to zero instances. Specify retain to keep the interruptible Capacity Reservation
 * active at zero capacity so that you can allocate instances to it again later. Specify default to
 * cancel the interruptible Capacity Reservation and return the capacity to your source Capacity
 * Reservation.
 */
export const ZeroSizePreferenceVariantLzfjir = {
  Retain: "retain",
  Default: "default",
} as const;
export type ZeroSizePreferenceVariantLzfjir =
  | (typeof ZeroSizePreferenceVariantLzfjir)[keyof typeof ZeroSizePreferenceVariantLzfjir]
  | (string & {});

export const zeroSizePreferenceVariantLzfjirSchema: EnumSchema<ZeroSizePreferenceVariantLzfjir> =
  s.enumOf<ZeroSizePreferenceVariantLzfjir>(ZeroSizePreferenceVariantLzfjir);
