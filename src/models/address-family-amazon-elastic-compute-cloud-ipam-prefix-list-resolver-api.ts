import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The address family for the IPAM prefix list resolver. Valid values are ipv4 and ipv6. You must
 * create separate resolvers for IPv4 and IPv6 CIDRs as they cannot be mixed in the same resolver.
 */
export const AddressFamilyAmazonElasticComputeCloudIpamPrefixListResolverApi = {
  Ipv4: "ipv4",
  Ipv6: "ipv6",
} as const;
export type AddressFamilyAmazonElasticComputeCloudIpamPrefixListResolverApi =
  | (typeof AddressFamilyAmazonElasticComputeCloudIpamPrefixListResolverApi)[keyof typeof AddressFamilyAmazonElasticComputeCloudIpamPrefixListResolverApi]
  | (string & {});

export const addressFamilyAmazonElasticComputeCloudIpamPrefixListResolverApiSchema: EnumSchema<AddressFamilyAmazonElasticComputeCloudIpamPrefixListResolverApi> =
  s.enumOf<AddressFamilyAmazonElasticComputeCloudIpamPrefixListResolverApi>(
    AddressFamilyAmazonElasticComputeCloudIpamPrefixListResolverApi,
  );
