import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the route. */
export const StateTransitGatewayRoute = {
  Pending: "pending",
  Active: "active",
  Blackhole: "blackhole",
  Deleting: "deleting",
  Deleted: "deleted",
} as const;
export type StateTransitGatewayRoute =
  | (typeof StateTransitGatewayRoute)[keyof typeof StateTransitGatewayRoute]
  | (string & {});

export const stateTransitGatewayRouteSchema: EnumSchema<StateTransitGatewayRoute> =
  s.enumOf<StateTransitGatewayRoute>(StateTransitGatewayRoute);
