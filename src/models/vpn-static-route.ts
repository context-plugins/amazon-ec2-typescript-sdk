import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceSchema, type Source } from "./source.js";
import { stateVpnStaticRouteSchema, type StateVpnStaticRoute } from "./state-vpn-static-route.js";

export type VpnStaticRoute = {
  /** The CIDR block associated with the local subnet of the customer data center. */
  destinationCidrBlock?: string;
  /** Indicates how the routes were provided. */
  source?: Source;
  /** The current state of the static route. */
  state?: StateVpnStaticRoute;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpnStaticRouteSchema: Schema<VpnStaticRoute> = s.object<VpnStaticRoute>(
  {
    destinationCidrBlock: s.optional(s.string()),
    source: s.optional(s.lazy(() => sourceSchema)),
    state: s.optional(s.lazy(() => stateVpnStaticRouteSchema)),
    _keysMap: {
      destinationCidrBlock: "DestinationCidrBlock",
      source: "Source",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
