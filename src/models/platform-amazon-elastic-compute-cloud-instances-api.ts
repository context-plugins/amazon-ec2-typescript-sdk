import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The instance operating system. */
export const PlatformAmazonElasticComputeCloudInstancesApi = {
  Windows: "Windows",
} as const;
export type PlatformAmazonElasticComputeCloudInstancesApi =
  | (typeof PlatformAmazonElasticComputeCloudInstancesApi)[keyof typeof PlatformAmazonElasticComputeCloudInstancesApi]
  | (string & {});

export const platformAmazonElasticComputeCloudInstancesApiSchema: EnumSchema<PlatformAmazonElasticComputeCloudInstancesApi> =
  s.enumOf<PlatformAmazonElasticComputeCloudInstancesApi>(PlatformAmazonElasticComputeCloudInstancesApi);
