import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Required for future-dated Capacity Reservations only. To create a Capacity Reservation for
 * immediate use, omit this parameter. Indicates that the requested capacity will be delivered in
 * addition to any running instances or reserved capacity that you have in your account at the
 * requested date and time. The only supported value is incremental.
 */
export const DeliveryPreferenceVariantApisep = {
  Fixed: "fixed",
  Incremental: "incremental",
} as const;
export type DeliveryPreferenceVariantApisep =
  | (typeof DeliveryPreferenceVariantApisep)[keyof typeof DeliveryPreferenceVariantApisep]
  | (string & {});

export const deliveryPreferenceVariantApisepSchema: EnumSchema<DeliveryPreferenceVariantApisep> =
  s.enumOf<DeliveryPreferenceVariantApisep>(DeliveryPreferenceVariantApisep);
