import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When you configure network bandwidth weighting, you can boost baseline bandwidth for either
 * networking or EBS by up to 25%. The total available baseline bandwidth for your instance remains
 * the same. The default option uses the standard bandwidth configuration for your instance type.
 */
export const BandwidthWeightingLaunchTemplateNetworkPerformanceOptions = {
  Default: "default",
  Vpc1: "vpc-1",
  Ebs1: "ebs-1",
} as const;
export type BandwidthWeightingLaunchTemplateNetworkPerformanceOptions =
  | (typeof BandwidthWeightingLaunchTemplateNetworkPerformanceOptions)[keyof typeof BandwidthWeightingLaunchTemplateNetworkPerformanceOptions]
  | (string & {});

export const bandwidthWeightingLaunchTemplateNetworkPerformanceOptionsSchema: EnumSchema<BandwidthWeightingLaunchTemplateNetworkPerformanceOptions> =
  s.enumOf<BandwidthWeightingLaunchTemplateNetworkPerformanceOptions>(
    BandwidthWeightingLaunchTemplateNetworkPerformanceOptions,
  );
