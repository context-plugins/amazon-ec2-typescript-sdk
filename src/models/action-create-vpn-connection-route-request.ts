import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionCreateVpnConnectionRouteRequest = {
  /** @default "CreateVpnConnectionRoute" */
  action?: "CreateVpnConnectionRoute";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The CIDR block associated with the local subnet of the customer network. */
  destinationCidrBlock: string;
  /** The ID of the VPN connection. */
  vpnConnectionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateVpnConnectionRouteRequestSchema: Schema<ActionCreateVpnConnectionRouteRequest> =
  s.object<ActionCreateVpnConnectionRouteRequest>(
    {
      action: s.defaulted(s.literal("CreateVpnConnectionRoute"), "CreateVpnConnectionRoute"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      destinationCidrBlock: s.string(),
      vpnConnectionId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        destinationCidrBlock: "DestinationCidrBlock",
        vpnConnectionId: "VpnConnectionId",
      },
    },
    { additionalProperties: s.json() },
  );
