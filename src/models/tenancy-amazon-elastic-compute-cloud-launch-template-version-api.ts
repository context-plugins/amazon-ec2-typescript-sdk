import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The tenancy of the instance. An instance with a tenancy of dedicated runs on single-tenant
 * hardware.
 */
export const TenancyAmazonElasticComputeCloudLaunchTemplateVersionApi = {
  Default: "default",
  Dedicated: "dedicated",
  Host: "host",
} as const;
export type TenancyAmazonElasticComputeCloudLaunchTemplateVersionApi =
  | (typeof TenancyAmazonElasticComputeCloudLaunchTemplateVersionApi)[keyof typeof TenancyAmazonElasticComputeCloudLaunchTemplateVersionApi]
  | (string & {});

export const tenancyAmazonElasticComputeCloudLaunchTemplateVersionApiSchema: EnumSchema<TenancyAmazonElasticComputeCloudLaunchTemplateVersionApi> =
  s.enumOf<TenancyAmazonElasticComputeCloudLaunchTemplateVersionApi>(
    TenancyAmazonElasticComputeCloudLaunchTemplateVersionApi,
  );
