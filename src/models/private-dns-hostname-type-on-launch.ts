import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of hostname to assign to instances in the subnet at launch. For IPv4-only and dual-stack
 * (IPv4 and IPv6) subnets, an instance DNS name can be based on the instance IPv4 address (ip-name)
 * or the instance ID (resource-name). For IPv6 only subnets, an instance DNS name must be based on
 * the instance ID (resource-name).
 */
export const PrivateDnsHostnameTypeOnLaunch = {
  IpName: "ip-name",
  ResourceName: "resource-name",
} as const;
export type PrivateDnsHostnameTypeOnLaunch =
  | (typeof PrivateDnsHostnameTypeOnLaunch)[keyof typeof PrivateDnsHostnameTypeOnLaunch]
  | (string & {});

export const privateDnsHostnameTypeOnLaunchSchema: EnumSchema<PrivateDnsHostnameTypeOnLaunch> =
  s.enumOf<PrivateDnsHostnameTypeOnLaunch>(PrivateDnsHostnameTypeOnLaunch);
