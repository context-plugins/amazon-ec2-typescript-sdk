import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The delivery method for a future-dated Capacity Reservation. incremental indicates that the
 * requested capacity is delivered in addition to any running instances and reserved capacity that
 * you have in your account at the requested date and time.
 */
export const DeliveryPreference = {
  Fixed: "fixed",
  Incremental: "incremental",
} as const;
export type DeliveryPreference = (typeof DeliveryPreference)[keyof typeof DeliveryPreference] | (string & {});

export const deliveryPreferenceSchema: EnumSchema<DeliveryPreference> =
  s.enumOf<DeliveryPreference>(DeliveryPreference);
