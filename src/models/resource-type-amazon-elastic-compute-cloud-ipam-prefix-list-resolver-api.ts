import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** For rules of type ipam-resource-cidr, this is the resource type. */
export const ResourceTypeAmazonElasticComputeCloudIpamPrefixListResolverApi = {
  Vpc: "vpc",
  Subnet: "subnet",
  Eip: "eip",
  PublicIpv4Pool: "public-ipv4-pool",
  Ipv6Pool: "ipv6-pool",
  Eni: "eni",
  AnycastIpList: "anycast-ip-list",
} as const;
export type ResourceTypeAmazonElasticComputeCloudIpamPrefixListResolverApi =
  | (typeof ResourceTypeAmazonElasticComputeCloudIpamPrefixListResolverApi)[keyof typeof ResourceTypeAmazonElasticComputeCloudIpamPrefixListResolverApi]
  | (string & {});

export const resourceTypeAmazonElasticComputeCloudIpamPrefixListResolverApiSchema: EnumSchema<ResourceTypeAmazonElasticComputeCloudIpamPrefixListResolverApi> =
  s.enumOf<ResourceTypeAmazonElasticComputeCloudIpamPrefixListResolverApi>(
    ResourceTypeAmazonElasticComputeCloudIpamPrefixListResolverApi,
  );
