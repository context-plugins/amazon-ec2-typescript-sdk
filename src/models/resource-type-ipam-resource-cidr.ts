import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of IPAM resource. */
export const ResourceTypeIpamResourceCidr = {
  Vpc: "vpc",
  Subnet: "subnet",
  Eip: "eip",
  PublicIpv4Pool: "public-ipv4-pool",
  Ipv6Pool: "ipv6-pool",
  Eni: "eni",
  AnycastIpList: "anycast-ip-list",
} as const;
export type ResourceTypeIpamResourceCidr =
  | (typeof ResourceTypeIpamResourceCidr)[keyof typeof ResourceTypeIpamResourceCidr]
  | (string & {});

export const resourceTypeIpamResourceCidrSchema: EnumSchema<ResourceTypeIpamResourceCidr> =
  s.enumOf<ResourceTypeIpamResourceCidr>(ResourceTypeIpamResourceCidr);
