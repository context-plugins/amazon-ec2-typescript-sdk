import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the static route. */
export const StateVpnStaticRoute = {
  Pending: "pending",
  Available: "available",
  Deleting: "deleting",
  Deleted: "deleted",
} as const;
export type StateVpnStaticRoute =
  | (typeof StateVpnStaticRoute)[keyof typeof StateVpnStaticRoute]
  | (string & {});

export const stateVpnStaticRouteSchema: EnumSchema<StateVpnStaticRoute> =
  s.enumOf<StateVpnStaticRoute>(StateVpnStaticRoute);
