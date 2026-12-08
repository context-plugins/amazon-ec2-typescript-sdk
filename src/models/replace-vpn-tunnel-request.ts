import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReplaceVpnTunnelRequest = {
  /** The ID of the Site-to-Site VPN connection. */
  vpnConnectionId: string;
  /** The external IP address of the VPN tunnel. */
  vpnTunnelOutsideIpAddress: string;
  /** Trigger pending tunnel endpoint maintenance. */
  applyPendingMaintenance?: boolean;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replaceVpnTunnelRequestSchema: Schema<ReplaceVpnTunnelRequest> =
  s.object<ReplaceVpnTunnelRequest>(
    {
      vpnConnectionId: s.string(),
      vpnTunnelOutsideIpAddress: s.string(),
      applyPendingMaintenance: s.optional(s.boolean()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        vpnConnectionId: "VpnConnectionId",
        vpnTunnelOutsideIpAddress: "VpnTunnelOutsideIpAddress",
        applyPendingMaintenance: "ApplyPendingMaintenance",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
