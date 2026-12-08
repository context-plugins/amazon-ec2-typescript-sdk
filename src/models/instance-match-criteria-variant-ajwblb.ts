import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the type of instance launches that the Capacity Reservation accepts. The options
 * include: open - The Capacity Reservation automatically matches all instances that have matching
 * attributes (instance type, platform, and Availability Zone). Instances that have matching
 * attributes run in the Capacity Reservation automatically without specifying any additional
 * parameters. targeted - The Capacity Reservation only accepts instances that have matching
 * attributes (instance type, platform, and Availability Zone), and explicitly target the Capacity
 * Reservation. This ensures that only permitted
 */
export const InstanceMatchCriteriaVariantAjwblb = {
  Open: "open",
  Targeted: "targeted",
} as const;
export type InstanceMatchCriteriaVariantAjwblb =
  | (typeof InstanceMatchCriteriaVariantAjwblb)[keyof typeof InstanceMatchCriteriaVariantAjwblb]
  | (string & {});

export const instanceMatchCriteriaVariantAjwblbSchema: EnumSchema<InstanceMatchCriteriaVariantAjwblb> =
  s.enumOf<InstanceMatchCriteriaVariantAjwblb>(InstanceMatchCriteriaVariantAjwblb);
