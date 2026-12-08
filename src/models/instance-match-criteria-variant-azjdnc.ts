import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The matching criteria (instance eligibility) that you want to use in the modified Capacity
 * Reservation. If you change the instance eligibility of an existing Capacity Reservation from
 * targeted to open, any running instances that match the attributes of the Capacity Reservation,
 * have the CapacityReservationPreference set to open, and are not yet running in the Capacity
 * Reservation, will automatically use the modified Capacity Reservation. To modify the instance
 * eligibility, the Capacity Reservation must be completely idle (zero usage).
 */
export const InstanceMatchCriteriaVariantAzjdnc = {
  Open: "open",
  Targeted: "targeted",
} as const;
export type InstanceMatchCriteriaVariantAzjdnc =
  | (typeof InstanceMatchCriteriaVariantAzjdnc)[keyof typeof InstanceMatchCriteriaVariantAzjdnc]
  | (string & {});

export const instanceMatchCriteriaVariantAzjdncSchema: EnumSchema<InstanceMatchCriteriaVariantAzjdnc> =
  s.enumOf<InstanceMatchCriteriaVariantAzjdnc>(InstanceMatchCriteriaVariantAzjdnc);
