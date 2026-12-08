import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The tenancy of the instance. An instance with a tenancy of dedicated runs on single-tenant
 * hardware. This parameter is not supported for CreateFleet. The host tenancy is not supported for
 * ImportInstance or for T3 instances that are configured for the unlimited CPU credit option.
 */
export const TenancyAmazonElasticComputeCloudFleetApi = {
  Default: "default",
  Dedicated: "dedicated",
  Host: "host",
} as const;
export type TenancyAmazonElasticComputeCloudFleetApi =
  | (typeof TenancyAmazonElasticComputeCloudFleetApi)[keyof typeof TenancyAmazonElasticComputeCloudFleetApi]
  | (string & {});

export const tenancyAmazonElasticComputeCloudFleetApiSchema: EnumSchema<TenancyAmazonElasticComputeCloudFleetApi> =
  s.enumOf<TenancyAmazonElasticComputeCloudFleetApi>(TenancyAmazonElasticComputeCloudFleetApi);
