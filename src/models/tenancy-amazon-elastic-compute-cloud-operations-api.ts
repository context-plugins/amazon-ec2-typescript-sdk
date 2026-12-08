import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the tenancy of the Capacity Block extension offering. A Capacity Block can have one of
 * the following tenancy settings: default - The Capacity Block is created on hardware that is
 * shared with other Amazon Web Services accounts. dedicated - The Capacity Block is created on
 * single-tenant hardware that is dedicated to a single Amazon Web Services account.
 */
export const TenancyAmazonElasticComputeCloudOperationsApi = {
  Default: "default",
  Dedicated: "dedicated",
} as const;
export type TenancyAmazonElasticComputeCloudOperationsApi =
  | (typeof TenancyAmazonElasticComputeCloudOperationsApi)[keyof typeof TenancyAmazonElasticComputeCloudOperationsApi]
  | (string & {});

export const tenancyAmazonElasticComputeCloudOperationsApiSchema: EnumSchema<TenancyAmazonElasticComputeCloudOperationsApi> =
  s.enumOf<TenancyAmazonElasticComputeCloudOperationsApi>(TenancyAmazonElasticComputeCloudOperationsApi);
