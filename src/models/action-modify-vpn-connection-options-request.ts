import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tunnelBandwidthSchema, type TunnelBandwidth } from "./tunnel-bandwidth.js";

export type ActionModifyVpnConnectionOptionsRequest = {
  /** @default "ModifyVpnConnectionOptions" */
  action?: "ModifyVpnConnectionOptions";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Site-to-Site VPN connection. */
  vpnConnectionId: string;
  /**
   * The IPv4 CIDR on the customer gateway (on-premises) side of the VPN connection. Default:
   * 0.0.0.0/0
   */
  localIpv4NetworkCidr?: string;
  /** The IPv4 CIDR on the Amazon Web Services side of the VPN connection. Default: 0.0.0.0/0 */
  remoteIpv4NetworkCidr?: string;
  /**
   * The IPv6 CIDR on the customer gateway (on-premises) side of the VPN connection. Default: ::/0
   */
  localIpv6NetworkCidr?: string;
  /** The IPv6 CIDR on the Amazon Web Services side of the VPN connection. Default: ::/0 */
  remoteIpv6NetworkCidr?: string;
  /**
   * The desired bandwidth specification for the VPN connection. standard supports up to 1.25 Gbps
   * per tunnel, while large supports up to 5 Gbps per tunnel. Large bandwidth is only available for
   * VPN connections attached to a transit gateway or to Cloud WAN. The default value is standard.
   */
  tunnelBandwidth?: TunnelBandwidth;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyVpnConnectionOptionsRequestSchema: Schema<ActionModifyVpnConnectionOptionsRequest> =
  s.object<ActionModifyVpnConnectionOptionsRequest>(
    {
      action: s.defaulted(s.literal("ModifyVpnConnectionOptions"), "ModifyVpnConnectionOptions"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      vpnConnectionId: s.string(),
      localIpv4NetworkCidr: s.optional(s.string()),
      remoteIpv4NetworkCidr: s.optional(s.string()),
      localIpv6NetworkCidr: s.optional(s.string()),
      remoteIpv6NetworkCidr: s.optional(s.string()),
      tunnelBandwidth: s.optional(s.lazy(() => tunnelBandwidthSchema)),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        vpnConnectionId: "VpnConnectionId",
        localIpv4NetworkCidr: "LocalIpv4NetworkCidr",
        remoteIpv4NetworkCidr: "RemoteIpv4NetworkCidr",
        localIpv6NetworkCidr: "LocalIpv6NetworkCidr",
        remoteIpv6NetworkCidr: "RemoteIpv6NetworkCidr",
        tunnelBandwidth: "TunnelBandwidth",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
