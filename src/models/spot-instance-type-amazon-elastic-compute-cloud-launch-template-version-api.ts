import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Spot Instance request type. */
export const SpotInstanceTypeAmazonElasticComputeCloudLaunchTemplateVersionApi = {
  OneTime: "one-time",
  Persistent: "persistent",
} as const;
export type SpotInstanceTypeAmazonElasticComputeCloudLaunchTemplateVersionApi =
  | (typeof SpotInstanceTypeAmazonElasticComputeCloudLaunchTemplateVersionApi)[keyof typeof SpotInstanceTypeAmazonElasticComputeCloudLaunchTemplateVersionApi]
  | (string & {});

export const spotInstanceTypeAmazonElasticComputeCloudLaunchTemplateVersionApiSchema: EnumSchema<SpotInstanceTypeAmazonElasticComputeCloudLaunchTemplateVersionApi> =
  s.enumOf<SpotInstanceTypeAmazonElasticComputeCloudLaunchTemplateVersionApi>(
    SpotInstanceTypeAmazonElasticComputeCloudLaunchTemplateVersionApi,
  );
