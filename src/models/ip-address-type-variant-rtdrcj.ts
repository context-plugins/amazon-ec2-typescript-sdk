import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The new IP address type for the EC2 Instance Connect Endpoint. PreserveClientIp is only supported
 * on IPv4 EC2 Instance Connect Endpoints. To use PreserveClientIp, the value for IpAddressType must
 * be ipv4.
 */
export const IpAddressTypeVariantRtdrcj = {
  Ipv4: "ipv4",
  Dualstack: "dualstack",
  Ipv6: "ipv6",
} as const;
export type IpAddressTypeVariantRtdrcj =
  | (typeof IpAddressTypeVariantRtdrcj)[keyof typeof IpAddressTypeVariantRtdrcj]
  | (string & {});

export const ipAddressTypeVariantRtdrcjSchema: EnumSchema<IpAddressTypeVariantRtdrcj> =
  s.enumOf<IpAddressTypeVariantRtdrcj>(IpAddressTypeVariantRtdrcj);
