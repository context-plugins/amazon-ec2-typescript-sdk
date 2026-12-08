import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The resource type of the IPAM policy document. The Amazon Web Services service or resource type
 * that can use IP addresses through IPAM policies. Supported services and resource types include:
 * Elastic IP addresses
 */
export const ResourceTypeIpamPolicyDocument = {
  Alb: "alb",
  Eip: "eip",
  Rds: "rds",
  Rnat: "rnat",
} as const;
export type ResourceTypeIpamPolicyDocument =
  | (typeof ResourceTypeIpamPolicyDocument)[keyof typeof ResourceTypeIpamPolicyDocument]
  | (string & {});

export const resourceTypeIpamPolicyDocumentSchema: EnumSchema<ResourceTypeIpamPolicyDocument> =
  s.enumOf<ResourceTypeIpamPolicyDocument>(ResourceTypeIpamPolicyDocument);
