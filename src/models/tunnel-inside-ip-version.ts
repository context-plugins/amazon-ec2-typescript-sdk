import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether the VPN tunnels process IPv4 or IPv6 traffic. */
export const TunnelInsideIpVersion = {
  Ipv4: "ipv4",
  Ipv6: "ipv6",
} as const;
export type TunnelInsideIpVersion =
  | (typeof TunnelInsideIpVersion)[keyof typeof TunnelInsideIpVersion]
  | (string & {});

export const tunnelInsideIpVersionSchema: EnumSchema<TunnelInsideIpVersion> =
  s.enumOf<TunnelInsideIpVersion>(TunnelInsideIpVersion);
