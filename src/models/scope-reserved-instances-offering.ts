import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Whether the Reserved Instance is applied to instances in a Region or an Availability Zone. */
export const ScopeReservedInstancesOffering = {
  AvailabilityZone: "Availability Zone",
  Region: "Region",
} as const;
export type ScopeReservedInstancesOffering =
  | (typeof ScopeReservedInstancesOffering)[keyof typeof ScopeReservedInstancesOffering]
  | (string & {});

export const scopeReservedInstancesOfferingSchema: EnumSchema<ScopeReservedInstancesOffering> =
  s.enumOf<ScopeReservedInstancesOffering>(ScopeReservedInstancesOffering);
