import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the bandwidth weighting option to boost the associated type of baseline bandwidth, as
 * follows: default This option uses the standard bandwidth configuration for your instance type.
 * vpc-1 This option boosts your networking baseline bandwidth and reduces your EBS baseline
 * bandwidth. ebs-1 This option boosts your EBS baseline bandwidth and reduces your networking
 * baseline bandwidth.
 */
export const BandwidthWeightingInstanceNetworkPerformanceOptionsRequest = {
  Default: "default",
  Vpc1: "vpc-1",
  Ebs1: "ebs-1",
} as const;
export type BandwidthWeightingInstanceNetworkPerformanceOptionsRequest =
  | (typeof BandwidthWeightingInstanceNetworkPerformanceOptionsRequest)[keyof typeof BandwidthWeightingInstanceNetworkPerformanceOptionsRequest]
  | (string & {});

export const bandwidthWeightingInstanceNetworkPerformanceOptionsRequestSchema: EnumSchema<BandwidthWeightingInstanceNetworkPerformanceOptionsRequest> =
  s.enumOf<BandwidthWeightingInstanceNetworkPerformanceOptionsRequest>(
    BandwidthWeightingInstanceNetworkPerformanceOptionsRequest,
  );
