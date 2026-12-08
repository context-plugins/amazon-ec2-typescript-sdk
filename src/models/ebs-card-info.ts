import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EbsCardInfo = {
  /** The index of the EBS card. */
  ebsCardIndex?: number;
  /** The baseline bandwidth performance for the EBS card, in Mbps. */
  baselineBandwidthInMbps?: number;
  /** The baseline throughput performance for the EBS card, in MBps. */
  baselineThroughputInMBps?: number;
  /** The baseline IOPS performance for the EBS card. */
  baselineIops?: number;
  /** The maximum bandwidth performance for the EBS card, in Mbps. */
  maximumBandwidthInMbps?: number;
  /** The maximum throughput performance for the EBS card, in MBps. */
  maximumThroughputInMBps?: number;
  /** The maximum IOPS performance for the EBS card. */
  maximumIops?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ebsCardInfoSchema: Schema<EbsCardInfo> = s.object<EbsCardInfo>(
  {
    ebsCardIndex: s.optional(s.int()),
    baselineBandwidthInMbps: s.optional(s.int()),
    baselineThroughputInMBps: s.optional(s.float64()),
    baselineIops: s.optional(s.int()),
    maximumBandwidthInMbps: s.optional(s.int()),
    maximumThroughputInMBps: s.optional(s.float64()),
    maximumIops: s.optional(s.int()),
    _keysMap: {
      ebsCardIndex: "EbsCardIndex",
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
