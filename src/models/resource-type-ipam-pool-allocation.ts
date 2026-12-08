import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the resource. */
export const ResourceTypeIpamPoolAllocation = {
  IpamPool: "ipam-pool",
  Vpc: "vpc",
  Ec2PublicIpv4Pool: "ec2-public-ipv4-pool",
  Custom: "custom",
  Subnet: "subnet",
  Eip: "eip",
  AnycastIpList: "anycast-ip-list",
} as const;
export type ResourceTypeIpamPoolAllocation =
  | (typeof ResourceTypeIpamPoolAllocation)[keyof typeof ResourceTypeIpamPoolAllocation]
  | (string & {});

export const resourceTypeIpamPoolAllocationSchema: EnumSchema<ResourceTypeIpamPoolAllocation> =
  s.enumOf<ResourceTypeIpamPoolAllocation>(ResourceTypeIpamPoolAllocation);
