import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the transit gateway route table. */
export const StateTransitGatewayRouteTable = {
  Pending: "pending",
  Available: "available",
  Deleting: "deleting",
  Deleted: "deleted",
} as const;
export type StateTransitGatewayRouteTable =
  | (typeof StateTransitGatewayRouteTable)[keyof typeof StateTransitGatewayRouteTable]
  | (string & {});

export const stateTransitGatewayRouteTableSchema: EnumSchema<StateTransitGatewayRouteTable> =
  s.enumOf<StateTransitGatewayRouteTable>(StateTransitGatewayRouteTable);
