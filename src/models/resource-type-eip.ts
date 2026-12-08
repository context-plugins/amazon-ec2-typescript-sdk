import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The resource type. */
export const ResourceTypeEip = {
  Vpc: "vpc",
  Subnet: "subnet",
  Eip: "eip",
  PublicIpv4Pool: "public-ipv4-pool",
  Ipv6Pool: "ipv6-pool",
  Eni: "eni",
  AnycastIpList: "anycast-ip-list",
} as const;
export type ResourceTypeEip = (typeof ResourceTypeEip)[keyof typeof ResourceTypeEip] | (string & {});

export const resourceTypeEipSchema: EnumSchema<ResourceTypeEip> = s.enumOf<ResourceTypeEip>(ResourceTypeEip);
