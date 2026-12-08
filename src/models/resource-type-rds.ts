import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The resource type for which to modify the allocation rules. The Amazon Web Services service or
 * resource type that can use IP addresses through IPAM policies. Supported services and resource
 * types include: Elastic IP addresses
 */
export const ResourceTypeRds = {
  Alb: "alb",
  Eip: "eip",
  Rds: "rds",
  Rnat: "rnat",
} as const;
export type ResourceTypeRds = (typeof ResourceTypeRds)[keyof typeof ResourceTypeRds] | (string & {});

export const resourceTypeRdsSchema: EnumSchema<ResourceTypeRds> = s.enumOf<ResourceTypeRds>(ResourceTypeRds);
