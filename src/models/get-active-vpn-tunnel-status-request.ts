import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetActiveVpnTunnelStatusRequest = {
  /** The ID of the VPN connection for which to retrieve the active tunnel status. */
  vpnConnectionId: string;
  /** The external IP address of the VPN tunnel for which to retrieve the active status. */
  vpnTunnelOutsideIpAddress: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getActiveVpnTunnelStatusRequestSchema: Schema<GetActiveVpnTunnelStatusRequest> =
  s.object<GetActiveVpnTunnelStatusRequest>(
    {
      vpnConnectionId: s.string(),
      vpnTunnelOutsideIpAddress: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        vpnConnectionId: "VpnConnectionId",
        vpnTunnelOutsideIpAddress: "VpnTunnelOutsideIpAddress",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
