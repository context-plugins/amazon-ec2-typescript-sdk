import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether the VPN tunnels process IPv4 or IPv6 traffic. */
export const TunnelInsideIpVersionVpnConnectionOptions = {
  Ipv4: "ipv4",
  Ipv6: "ipv6",
} as const;
export type TunnelInsideIpVersionVpnConnectionOptions =
  | (typeof TunnelInsideIpVersionVpnConnectionOptions)[keyof typeof TunnelInsideIpVersionVpnConnectionOptions]
  | (string & {});

export const tunnelInsideIpVersionVpnConnectionOptionsSchema: EnumSchema<TunnelInsideIpVersionVpnConnectionOptions> =
  s.enumOf<TunnelInsideIpVersionVpnConnectionOptions>(TunnelInsideIpVersionVpnConnectionOptions);
