import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The IP address type of the Client VPN endpoint. Possible values are ipv4 for IPv4 addressing
 * only, ipv6 for IPv6 addressing only, or dual-stack for both IPv4 and IPv6 addressing.
 */
export const EndpointIpAddressType = {
  Ipv4: "ipv4",
  Ipv6: "ipv6",
  DualStack: "dual-stack",
} as const;
export type EndpointIpAddressType =
  | (typeof EndpointIpAddressType)[keyof typeof EndpointIpAddressType]
  | (string & {});

export const endpointIpAddressTypeSchema: EnumSchema<EndpointIpAddressType> =
  s.enumOf<EndpointIpAddressType>(EndpointIpAddressType);
