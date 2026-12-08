import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the Availability Zone, Local Zone, or Wavelength Zone. The possible values are
 * available, unavailable, and constrained.
 */
export const StateAvailabilityZone = {
  Available: "available",
  Information: "information",
  Impaired: "impaired",
  Unavailable: "unavailable",
  Constrained: "constrained",
} as const;
export type StateAvailabilityZone =
  | (typeof StateAvailabilityZone)[keyof typeof StateAvailabilityZone]
  | (string & {});

export const stateAvailabilityZoneSchema: EnumSchema<StateAvailabilityZone> =
  s.enumOf<StateAvailabilityZone>(StateAvailabilityZone);
