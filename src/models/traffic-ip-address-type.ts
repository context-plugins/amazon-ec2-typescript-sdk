import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The IP address type of the Client VPN endpoint. Possible values are either ipv4 for IPv4
 * addressing only, ipv6 for IPv6 addressing only, or dual-stack for both IPv4 and IPv6 addressing.
 */
export const TrafficIpAddressType = {
  Ipv4: "ipv4",
  Ipv6: "ipv6",
  DualStack: "dual-stack",
} as const;
export type TrafficIpAddressType =
  | (typeof TrafficIpAddressType)[keyof typeof TrafficIpAddressType]
  | (string & {});

export const trafficIpAddressTypeSchema: EnumSchema<TrafficIpAddressType> =
  s.enumOf<TrafficIpAddressType>(TrafficIpAddressType);
