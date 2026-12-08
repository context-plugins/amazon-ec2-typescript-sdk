import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The IP address type for traffic within the Client VPN tunnel. Valid values are ipv4 (default) for
 * IPv4 traffic only, ipv6 for IPv6 addressing only, or dual-stack for both IPv4 and IPv6 traffic.
 * When set to dual-stack, clients can access both IPv4 and IPv6 resources through the VPN .
 */
export const TrafficIpAddressTypeVariantNcrhjm = {
  Ipv4: "ipv4",
  Ipv6: "ipv6",
  DualStack: "dual-stack",
} as const;
export type TrafficIpAddressTypeVariantNcrhjm =
  | (typeof TrafficIpAddressTypeVariantNcrhjm)[keyof typeof TrafficIpAddressTypeVariantNcrhjm]
  | (string & {});

export const trafficIpAddressTypeVariantNcrhjmSchema: EnumSchema<TrafficIpAddressTypeVariantNcrhjm> =
  s.enumOf<TrafficIpAddressTypeVariantNcrhjm>(TrafficIpAddressTypeVariantNcrhjm);
