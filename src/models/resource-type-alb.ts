import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The resource type for which to get the allocation rules. The Amazon Web Services service or
 * resource type that can use IP addresses through IPAM policies. Supported services and resource
 * types include: Elastic IP addresses
 */
export const ResourceTypeAlb = {
  Alb: "alb",
  Eip: "eip",
  Rds: "rds",
  Rnat: "rnat",
} as const;
export type ResourceTypeAlb = (typeof ResourceTypeAlb)[keyof typeof ResourceTypeAlb] | (string & {});

export const resourceTypeAlbSchema: EnumSchema<ResourceTypeAlb> = s.enumOf<ResourceTypeAlb>(ResourceTypeAlb);
