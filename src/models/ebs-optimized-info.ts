import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EbsOptimizedInfo = {
  /** The baseline bandwidth performance for an EBS-optimized instance type, in Mbps. */
  baselineBandwidthInMbps?: number;
  /** The baseline throughput performance for an EBS-optimized instance type, in MB/s. */
  baselineThroughputInMBps?: number;
  /**
   * The baseline input/output storage operations per seconds for an EBS-optimized instance type.
   */
  baselineIops?: number;
  /** The maximum bandwidth performance for an EBS-optimized instance type, in Mbps. */
  maximumBandwidthInMbps?: number;
  /** The maximum throughput performance for an EBS-optimized instance type, in MB/s. */
  maximumThroughputInMBps?: number;
  /** The maximum input/output storage operations per second for an EBS-optimized instance type. */
  maximumIops?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsOptimizedInfoSchema: Schema<EbsOptimizedInfo> = s.object<EbsOptimizedInfo>(
  {
    baselineBandwidthInMbps: s.optional(s.int()),
    baselineThroughputInMBps: s.optional(s.float64()),
    baselineIops: s.optional(s.int()),
    maximumBandwidthInMbps: s.optional(s.int()),
    maximumThroughputInMBps: s.optional(s.float64()),
    maximumIops: s.optional(s.int()),
    _keysMap: {
      baselineBandwidthInMbps: "BaselineBandwidthInMbps",
      baselineThroughputInMBps: "BaselineThroughputInMBps",
      baselineIops: "BaselineIops",
      maximumBandwidthInMbps: "MaximumBandwidthInMbps",
      maximumThroughputInMBps: "MaximumThroughputInMBps",
      maximumIops: "MaximumIops",
    },
  },
  { additionalProperties: s.json() },
);
