import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The behavior when a Spot Instance is interrupted. The default is terminate. */
export const InstanceInterruptionBehaviorAmazonElasticComputeCloudLaunchTemplateVersionApi = {
  Hibernate: "hibernate",
  Stop: "stop",
  Terminate: "terminate",
} as const;
export type InstanceInterruptionBehaviorAmazonElasticComputeCloudLaunchTemplateVersionApi =
  | (typeof InstanceInterruptionBehaviorAmazonElasticComputeCloudLaunchTemplateVersionApi)[keyof typeof InstanceInterruptionBehaviorAmazonElasticComputeCloudLaunchTemplateVersionApi]
  | (string & {});

export const instanceInterruptionBehaviorAmazonElasticComputeCloudLaunchTemplateVersionApiSchema: EnumSchema<InstanceInterruptionBehaviorAmazonElasticComputeCloudLaunchTemplateVersionApi> =
  s.enumOf<InstanceInterruptionBehaviorAmazonElasticComputeCloudLaunchTemplateVersionApi>(
    InstanceInterruptionBehaviorAmazonElasticComputeCloudLaunchTemplateVersionApi,
  );
