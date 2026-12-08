import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The tenancy options for instances launched into the VPC. For default, instances are launched with
 * shared tenancy by default. You can launch instances with any tenancy into a shared tenancy VPC.
 * For dedicated, instances are launched as dedicated tenancy instances by default. You can only
 * launch instances with a tenancy of dedicated or host into a dedicated tenancy VPC. Important: The
 * host value cannot be used with this parameter. Use the default or dedicated values only. Default:
 * default
 */
export const InstanceTenancyAmazonElasticComputeCloudVpcApi = {
  Default: "default",
  Dedicated: "dedicated",
  Host: "host",
} as const;
export type InstanceTenancyAmazonElasticComputeCloudVpcApi =
  | (typeof InstanceTenancyAmazonElasticComputeCloudVpcApi)[keyof typeof InstanceTenancyAmazonElasticComputeCloudVpcApi]
  | (string & {});

export const instanceTenancyAmazonElasticComputeCloudVpcApiSchema: EnumSchema<InstanceTenancyAmazonElasticComputeCloudVpcApi> =
  s.enumOf<InstanceTenancyAmazonElasticComputeCloudVpcApi>(InstanceTenancyAmazonElasticComputeCloudVpcApi);
