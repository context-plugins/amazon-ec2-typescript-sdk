import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceInterruptionBehaviorAmazonElasticComputeCloudLaunchTemplateVersionApiSchema,
  type InstanceInterruptionBehaviorAmazonElasticComputeCloudLaunchTemplateVersionApi,
} from "./instance-interruption-behavior-amazon-elastic-compute-cloud-launch-template-version-api.js";
import {
  spotInstanceTypeAmazonElasticComputeCloudLaunchTemplateVersionApiSchema,
  type SpotInstanceTypeAmazonElasticComputeCloudLaunchTemplateVersionApi,
} from "./spot-instance-type-amazon-elastic-compute-cloud-launch-template-version-api.js";

export type LaunchTemplateSpotMarketOptionsRequest = {
  /**
   * The maximum hourly price you're willing to pay for a Spot Instance. We do not recommend using
   * this parameter because it can lead to increased interruptions. If you do not specify this
   * parameter, you will pay the current Spot price. If you do specify this parameter, it must be
   * more than USD $0.001. Specifying a value below USD $0.001 will result in an
   * InvalidParameterValue error message when the launch template is used to launch an instance. If
   * you specify a maximum price, your Spot Instances will be interrupted more frequently than if
   * you do not specify this parameter.
   */
  maxPrice?: string;
  /** The Spot Instance request type. */
  spotInstanceType?: SpotInstanceTypeAmazonElasticComputeCloudLaunchTemplateVersionApi;
  /** Deprecated. */
  blockDurationMinutes?: number;
  /**
   * The end date of the request, in UTC format (YYYY-MM-DDTHH:MM:SSZ). Supported only for
   * persistent requests. For a persistent request, the request remains active until the ValidUntil
   * date and time is reached. Otherwise, the request remains active until you cancel it. For a
   * one-time request, ValidUntil is not supported. The request remains active until all instances
   * launch or you cancel the request. Default: 7 days from the current date
   */
  validUntil?: Date;
  /** The behavior when a Spot Instance is interrupted. The default is terminate. */
  instanceInterruptionBehavior?: InstanceInterruptionBehaviorAmazonElasticComputeCloudLaunchTemplateVersionApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateSpotMarketOptionsRequestSchema: Schema<LaunchTemplateSpotMarketOptionsRequest> =
  s.object<LaunchTemplateSpotMarketOptionsRequest>(
    {
      maxPrice: s.optional(s.string()),
      spotInstanceType: s.optional(
        s.lazy(() => spotInstanceTypeAmazonElasticComputeCloudLaunchTemplateVersionApiSchema),
      ),
      blockDurationMinutes: s.optional(s.int()),
      validUntil: s.optional(s.dateTime()),
      instanceInterruptionBehavior: s.optional(
        s.lazy(() => instanceInterruptionBehaviorAmazonElasticComputeCloudLaunchTemplateVersionApiSchema),
      ),
      _keysMap: {
        maxPrice: "MaxPrice",
        spotInstanceType: "SpotInstanceType",
        blockDurationMinutes: "BlockDurationMinutes",
        validUntil: "ValidUntil",
        instanceInterruptionBehavior: "InstanceInterruptionBehavior",
      },
    },
    { additionalProperties: s.json() },
  );
