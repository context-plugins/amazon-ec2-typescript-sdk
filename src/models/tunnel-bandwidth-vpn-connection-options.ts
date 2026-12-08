import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The configured bandwidth for the VPN tunnel. Represents the current throughput capacity setting
 * for the tunnel connection. standard tunnel bandwidth supports up to 1.25 Gbps per tunnel while
 * large supports up to 5 Gbps per tunnel. If no tunnel bandwidth was specified for the connection,
 * standard is used as the default value.
 */
export const TunnelBandwidthVpnConnectionOptions = {
  Standard: "standard",
  Large: "large",
} as const;
export type TunnelBandwidthVpnConnectionOptions =
  | (typeof TunnelBandwidthVpnConnectionOptions)[keyof typeof TunnelBandwidthVpnConnectionOptions]
  | (string & {});

export const tunnelBandwidthVpnConnectionOptionsSchema: EnumSchema<TunnelBandwidthVpnConnectionOptions> =
  s.enumOf<TunnelBandwidthVpnConnectionOptions>(TunnelBandwidthVpnConnectionOptions);
