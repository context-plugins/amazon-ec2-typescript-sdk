import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the transit gateway multicast domain. */
export const StateTransitGatewayMulticastDomain = {
  Pending: "pending",
  Available: "available",
  Deleting: "deleting",
  Deleted: "deleted",
} as const;
export type StateTransitGatewayMulticastDomain =
  | (typeof StateTransitGatewayMulticastDomain)[keyof typeof StateTransitGatewayMulticastDomain]
  | (string & {});

export const stateTransitGatewayMulticastDomainSchema: EnumSchema<StateTransitGatewayMulticastDomain> =
  s.enumOf<StateTransitGatewayMulticastDomain>(StateTransitGatewayMulticastDomain);
