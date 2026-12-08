import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteVpnConnectionRouteRequest = {
  /** The CIDR block associated with the local subnet of the customer network. */
  destinationCidrBlock: string;
  /** The ID of the VPN connection. */
  vpnConnectionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteVpnConnectionRouteRequestSchema: Schema<DeleteVpnConnectionRouteRequest> =
  s.object<DeleteVpnConnectionRouteRequest>(
    {
      destinationCidrBlock: s.string(),
      vpnConnectionId: s.string(),
      _keysMap: {
        destinationCidrBlock: "DestinationCidrBlock",
        vpnConnectionId: "VpnConnectionId",
      },
    },
    { additionalProperties: s.json() },
  );
