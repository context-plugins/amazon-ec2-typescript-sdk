import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionModifyVpnConnectionRequest = {
  /** @default "ModifyVpnConnection" */
  action?: "ModifyVpnConnection";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the VPN connection. */
  vpnConnectionId: string;
  /** The ID of the transit gateway. */
  transitGatewayId?: string;
  /** The ID of the customer gateway at your end of the VPN connection. */
  customerGatewayId?: string;
  /**
   * The ID of the virtual private gateway at the Amazon Web Services side of the VPN connection.
   */
  vpnGatewayId?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyVpnConnectionRequestSchema: Schema<ActionModifyVpnConnectionRequest> =
  s.object<ActionModifyVpnConnectionRequest>(
    {
      action: s.defaulted(s.literal("ModifyVpnConnection"), "ModifyVpnConnection"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      vpnConnectionId: s.string(),
      transitGatewayId: s.optional(s.string()),
      customerGatewayId: s.optional(s.string()),
      vpnGatewayId: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        vpnConnectionId: "VpnConnectionId",
        transitGatewayId: "TransitGatewayId",
        customerGatewayId: "CustomerGatewayId",
        vpnGatewayId: "VpnGatewayId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
