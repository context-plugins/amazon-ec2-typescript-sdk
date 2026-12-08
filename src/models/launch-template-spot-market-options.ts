import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instanceInterruptionBehaviorLaunchTemplateSpotMarketOptionsSchema,
  type InstanceInterruptionBehaviorLaunchTemplateSpotMarketOptions,
} from "./instance-interruption-behavior-launch-template-spot-market-options.js";
import {
  spotInstanceTypeAmazonElasticComputeCloudLaunchTemplateVersionApiSchema,
  type SpotInstanceTypeAmazonElasticComputeCloudLaunchTemplateVersionApi,
} from "./spot-instance-type-amazon-elastic-compute-cloud-launch-template-version-api.js";

export type LaunchTemplateSpotMarketOptions = {
  /**
   * The maximum hourly price you're willing to pay for a Spot Instance. We do not recommend using
   * this parameter because it can lead to increased interruptions. If you do not specify this
   * parameter, you will pay the current Spot price. If you do specify this parameter, it must be
   * more than USD $0.001. Specifying a value below USD $0.001 will result in an
   * InvalidParameterValue error message when the launch template is used to launch an instance.
   */
  maxPrice?: string;
  /** The Spot Instance request type. */
  spotInstanceType?: SpotInstanceTypeAmazonElasticComputeCloudLaunchTemplateVersionApi;
  /**
   * The required duration for the Spot Instances (also known as Spot blocks), in minutes. This
   * value must be a multiple of 60 (60, 120, 180, 240, 300, or 360).
   */
  blockDurationMinutes?: number;
  /**
   * The end date of the request. For a one-time request, the request remains active until all
   * instances launch, the request is canceled, or this date is reached. If the request is
   * persistent, it remains active until it is canceled or this date and time is reached.
   */
  validUntil?: Date;
  /** The behavior when a Spot Instance is interrupted. */
  instanceInterruptionBehavior?: InstanceInterruptionBehaviorLaunchTemplateSpotMarketOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateSpotMarketOptionsSchema: Schema<LaunchTemplateSpotMarketOptions> =
  s.object<LaunchTemplateSpotMarketOptions>(
    {
      maxPrice: s.optional(s.string()),
      spotInstanceType: s.optional(
        s.lazy(() => spotInstanceTypeAmazonElasticComputeCloudLaunchTemplateVersionApiSchema),
      ),
      blockDurationMinutes: s.optional(s.int()),
      validUntil: s.optional(s.dateTime()),
      instanceInterruptionBehavior: s.optional(
        s.lazy(() => instanceInterruptionBehaviorLaunchTemplateSpotMarketOptionsSchema),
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
