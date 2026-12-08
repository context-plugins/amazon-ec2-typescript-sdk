import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The IP address source for pools in the public scope. Only used for provisioning IP address CIDRs
 * to pools in the public scope. Default is byoip. For more information, see Create IPv6 pools in
 * the Amazon VPC IPAM User Guide. By default, you can add only one Amazon-provided IPv6 CIDR block
 * to a top-level IPv6 pool if PublicIpSource is amazon. For information on increasing the default
 * limit, see Quotas for your IPAM in the Amazon VPC IPAM User Guide.
 */
export const PublicIpSource = {
  Amazon: "amazon",
  Byoip: "byoip",
} as const;
export type PublicIpSource = (typeof PublicIpSource)[keyof typeof PublicIpSource] | (string & {});

export const publicIpSourceSchema: EnumSchema<PublicIpSource> = s.enumOf<PublicIpSource>(PublicIpSource);
