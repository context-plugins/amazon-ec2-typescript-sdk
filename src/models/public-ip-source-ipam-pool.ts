import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The IP address source for pools in the public scope. Only used for provisioning IP address CIDRs
 * to pools in the public scope. Default is BYOIP. For more information, see Create IPv6 pools in
 * the Amazon VPC IPAM User Guide. By default, you can add only one Amazon-provided IPv6 CIDR block
 * to a top-level IPv6 pool. For information on increasing the default limit, see Quotas for your
 * IPAM in the Amazon VPC IPAM User Guide.
 */
export const PublicIpSourceIpamPool = {
  Amazon: "amazon",
  Byoip: "byoip",
} as const;
export type PublicIpSourceIpamPool =
  | (typeof PublicIpSourceIpamPool)[keyof typeof PublicIpSourceIpamPool]
  | (string & {});

export const publicIpSourceIpamPoolSchema: EnumSchema<PublicIpSourceIpamPool> =
  s.enumOf<PublicIpSourceIpamPool>(PublicIpSourceIpamPool);
