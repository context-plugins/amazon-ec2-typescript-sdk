import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the VPN connection. */
export const StateVpnConnection = {
  Pending: "pending",
  Available: "available",
  Deleting: "deleting",
  Deleted: "deleted",
} as const;
export type StateVpnConnection = (typeof StateVpnConnection)[keyof typeof StateVpnConnection] | (string & {});

export const stateVpnConnectionSchema: EnumSchema<StateVpnConnection> =
  s.enumOf<StateVpnConnection>(StateVpnConnection);
