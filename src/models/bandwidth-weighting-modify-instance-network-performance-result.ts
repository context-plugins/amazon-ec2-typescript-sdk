import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Contains the updated configuration for bandwidth weighting on the specified instance. */
export const BandwidthWeightingModifyInstanceNetworkPerformanceResult = {
  Default: "default",
  Vpc1: "vpc-1",
  Ebs1: "ebs-1",
} as const;
export type BandwidthWeightingModifyInstanceNetworkPerformanceResult =
  | (typeof BandwidthWeightingModifyInstanceNetworkPerformanceResult)[keyof typeof BandwidthWeightingModifyInstanceNetworkPerformanceResult]
  | (string & {});

export const bandwidthWeightingModifyInstanceNetworkPerformanceResultSchema: EnumSchema<BandwidthWeightingModifyInstanceNetworkPerformanceResult> =
  s.enumOf<BandwidthWeightingModifyInstanceNetworkPerformanceResult>(
    BandwidthWeightingModifyInstanceNetworkPerformanceResult,
  );
