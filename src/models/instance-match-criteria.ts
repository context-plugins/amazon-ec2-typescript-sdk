import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the type of instance launches that the Capacity Reservation accepts. The options
 * include: open - The Capacity Reservation accepts all instances that have matching attributes
 * (instance type, platform, and Availability Zone). Instances that have matching attributes launch
 * into the Capacity Reservation automatically without specifying any additional parameters.
 * targeted - The Capacity Reservation only accepts instances that have matching attributes
 * (instance type, platform, and Availability Zone), and explicitly target the Capacity Reservation.
 * This ensures that only permitted instances
 */
export const InstanceMatchCriteria = {
  Open: "open",
  Targeted: "targeted",
} as const;
export type InstanceMatchCriteria =
  | (typeof InstanceMatchCriteria)[keyof typeof InstanceMatchCriteria]
  | (string & {});

export const instanceMatchCriteriaSchema: EnumSchema<InstanceMatchCriteria> =
  s.enumOf<InstanceMatchCriteria>(InstanceMatchCriteria);
