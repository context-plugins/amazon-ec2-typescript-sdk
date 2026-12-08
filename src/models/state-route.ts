import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state of the route. The blackhole state indicates that the route's target isn't available
 * (for example, the specified gateway isn't attached to the VPC, or the specified NAT instance has
 * been terminated).
 */
export const StateRoute = {
  Active: "active",
  Blackhole: "blackhole",
  Filtered: "filtered",
} as const;
export type StateRoute = (typeof StateRoute)[keyof typeof StateRoute] | (string & {});

export const stateRouteSchema: EnumSchema<StateRoute> = s.enumOf<StateRoute>(StateRoute);
