import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bandwidthWeightingLaunchTemplateNetworkPerformanceOptionsSchema,
  type BandwidthWeightingLaunchTemplateNetworkPerformanceOptions,
} from "./bandwidth-weighting-launch-template-network-performance-options.js";

export type LaunchTemplateNetworkPerformanceOptions = {
  /**
   * When you configure network bandwidth weighting, you can boost baseline bandwidth for either
   * networking or EBS by up to 25%. The total available baseline bandwidth for your instance
   * remains the same. The default option uses the standard bandwidth configuration for your
   * instance type.
   */
  bandwidthWeighting?: BandwidthWeightingLaunchTemplateNetworkPerformanceOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateNetworkPerformanceOptionsSchema: Schema<LaunchTemplateNetworkPerformanceOptions> =
  s.object<LaunchTemplateNetworkPerformanceOptions>(
    {
      bandwidthWeighting: s.optional(
        s.lazy(() => bandwidthWeightingLaunchTemplateNetworkPerformanceOptionsSchema),
      ),
      _keysMap: {
        bandwidthWeighting: "BandwidthWeighting",
      },
    },
    { additionalProperties: s.json() },
  );
