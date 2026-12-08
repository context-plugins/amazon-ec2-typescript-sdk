import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionModifyVpnTunnelCertificateRequest = {
  /** @default "ModifyVpnTunnelCertificate" */
  action?: "ModifyVpnTunnelCertificate";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Amazon Web Services Site-to-Site VPN connection. */
  vpnConnectionId: string;
  /** The external IP address of the VPN tunnel. */
  vpnTunnelOutsideIpAddress: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyVpnTunnelCertificateRequestSchema: Schema<ActionModifyVpnTunnelCertificateRequest> =
  s.object<ActionModifyVpnTunnelCertificateRequest>(
    {
      action: s.defaulted(s.literal("ModifyVpnTunnelCertificate"), "ModifyVpnTunnelCertificate"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      vpnConnectionId: s.string(),
      vpnTunnelOutsideIpAddress: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        vpnConnectionId: "VpnConnectionId",
        vpnTunnelOutsideIpAddress: "VpnTunnelOutsideIpAddress",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
