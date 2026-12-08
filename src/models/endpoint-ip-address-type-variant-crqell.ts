import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The IP address type for the Client VPN endpoint. Valid values are ipv4 (default) for IPv4
 * addressing only, ipv6 for IPv6 addressing only, or dual-stack for both IPv4 and IPv6 addressing.
 * When set to dual-stack, clients can connect to the endpoint using either IPv4 or IPv6 addresses..
 */
export const EndpointIpAddressTypeVariantCrqell = {
  Ipv4: "ipv4",
  Ipv6: "ipv6",
  DualStack: "dual-stack",
} as const;
export type EndpointIpAddressTypeVariantCrqell =
  | (typeof EndpointIpAddressTypeVariantCrqell)[keyof typeof EndpointIpAddressTypeVariantCrqell]
  | (string & {});

export const endpointIpAddressTypeVariantCrqellSchema: EnumSchema<EndpointIpAddressTypeVariantCrqell> =
  s.enumOf<EndpointIpAddressTypeVariantCrqell>(EndpointIpAddressTypeVariantCrqell);
