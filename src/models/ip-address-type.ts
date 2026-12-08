import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The IP address type of the endpoint. If no value is specified, the default value is determined by
 * the IP address type of the subnet: dualstack - If the subnet has both IPv4 and IPv6 CIDRs ipv4 -
 * If the subnet has only IPv4 CIDRs ipv6 - If the subnet has only IPv6 CIDRs PreserveClientIp is
 * only supported on IPv4 EC2 Instance Connect Endpoints. To use PreserveClientIp, the value for
 * IpAddressType must be ipv4.
 */
export const IpAddressType = {
  Ipv4: "ipv4",
  Dualstack: "dualstack",
  Ipv6: "ipv6",
} as const;
export type IpAddressType = (typeof IpAddressType)[keyof typeof IpAddressType] | (string & {});

export const ipAddressTypeSchema: EnumSchema<IpAddressType> = s.enumOf<IpAddressType>(IpAddressType);
