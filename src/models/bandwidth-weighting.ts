import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * When you configure network bandwidth weighting, you can boost your baseline bandwidth for either
 * networking or EBS by up to 25%. The total available baseline bandwidth for your instance remains
 * the same. The default option uses the standard bandwidth configuration for your instance type.
 */
export const BandwidthWeighting = {
  Default: "default",
  Vpc1: "vpc-1",
  Ebs1: "ebs-1",
} as const;
export type BandwidthWeighting = (typeof BandwidthWeighting)[keyof typeof BandwidthWeighting] | (string & {});

export const bandwidthWeightingSchema: EnumSchema<BandwidthWeighting> =
  s.enumOf<BandwidthWeighting>(BandwidthWeighting);
