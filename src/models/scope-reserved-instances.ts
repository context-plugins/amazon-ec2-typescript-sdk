import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The scope of the Reserved Instance. */
export const ScopeReservedInstances = {
  AvailabilityZone: "Availability Zone",
  Region: "Region",
} as const;
export type ScopeReservedInstances =
  | (typeof ScopeReservedInstances)[keyof typeof ScopeReservedInstances]
  | (string & {});

export const scopeReservedInstancesSchema: EnumSchema<ScopeReservedInstances> =
  s.enumOf<ScopeReservedInstances>(ScopeReservedInstances);
