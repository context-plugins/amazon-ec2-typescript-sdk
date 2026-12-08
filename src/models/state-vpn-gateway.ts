import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the virtual private gateway. */
export const StateVpnGateway = {
  Pending: "pending",
  Available: "available",
  Deleting: "deleting",
  Deleted: "deleted",
} as const;
export type StateVpnGateway = (typeof StateVpnGateway)[keyof typeof StateVpnGateway] | (string & {});

export const stateVpnGatewaySchema: EnumSchema<StateVpnGateway> = s.enumOf<StateVpnGateway>(StateVpnGateway);
