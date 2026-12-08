import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The value is windows for Windows instances in an EC2 Fleet. Otherwise, the value is blank. */
export const PlatformAmazonElasticComputeCloudFleetApi = {
  Windows: "Windows",
} as const;
export type PlatformAmazonElasticComputeCloudFleetApi =
  | (typeof PlatformAmazonElasticComputeCloudFleetApi)[keyof typeof PlatformAmazonElasticComputeCloudFleetApi]
  | (string & {});

export const platformAmazonElasticComputeCloudFleetApiSchema: EnumSchema<PlatformAmazonElasticComputeCloudFleetApi> =
  s.enumOf<PlatformAmazonElasticComputeCloudFleetApi>(PlatformAmazonElasticComputeCloudFleetApi);
