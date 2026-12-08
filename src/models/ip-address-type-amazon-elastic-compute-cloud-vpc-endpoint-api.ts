import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The IP address type for the endpoint. */
export const IpAddressTypeAmazonElasticComputeCloudVpcEndpointApi = {
  Ipv4: "ipv4",
  Dualstack: "dualstack",
  Ipv6: "ipv6",
} as const;
export type IpAddressTypeAmazonElasticComputeCloudVpcEndpointApi =
  | (typeof IpAddressTypeAmazonElasticComputeCloudVpcEndpointApi)[keyof typeof IpAddressTypeAmazonElasticComputeCloudVpcEndpointApi]
  | (string & {});

export const ipAddressTypeAmazonElasticComputeCloudVpcEndpointApiSchema: EnumSchema<IpAddressTypeAmazonElasticComputeCloudVpcEndpointApi> =
  s.enumOf<IpAddressTypeAmazonElasticComputeCloudVpcEndpointApi>(
    IpAddressTypeAmazonElasticComputeCloudVpcEndpointApi,
  );
