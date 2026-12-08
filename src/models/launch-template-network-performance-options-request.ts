import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bandwidthWeightingInstanceNetworkPerformanceOptionsRequestSchema,
  type BandwidthWeightingInstanceNetworkPerformanceOptionsRequest,
} from "./bandwidth-weighting-instance-network-performance-options-request.js";

export type LaunchTemplateNetworkPerformanceOptionsRequest = {
  /**
   * Specify the bandwidth weighting option to boost the associated type of baseline bandwidth, as
   * follows: default This option uses the standard bandwidth configuration for your instance type.
   * vpc-1 This option boosts your networking baseline bandwidth and reduces your EBS baseline
   * bandwidth. ebs-1 This option boosts your EBS baseline bandwidth and reduces your networking
   * baseline bandwidth.
   */
  bandwidthWeighting?: BandwidthWeightingInstanceNetworkPerformanceOptionsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchTemplateNetworkPerformanceOptionsRequestSchema: Schema<LaunchTemplateNetworkPerformanceOptionsRequest> =
  s.object<LaunchTemplateNetworkPerformanceOptionsRequest>(
    {
      bandwidthWeighting: s.optional(
        s.lazy(() => bandwidthWeightingInstanceNetworkPerformanceOptionsRequestSchema),
      ),
      _keysMap: {
        bandwidthWeighting: "BandwidthWeighting",
      },
    },
    { additionalProperties: s.json() },
  );
