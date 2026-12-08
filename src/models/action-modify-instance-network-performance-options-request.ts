import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bandwidthWeightingVariantXywwzqSchema,
  type BandwidthWeightingVariantXywwzq,
} from "./bandwidth-weighting-variant-xywwzq.js";

export type ActionModifyInstanceNetworkPerformanceOptionsRequest = {
  /** @default "ModifyInstanceNetworkPerformanceOptions" */
  action?: "ModifyInstanceNetworkPerformanceOptions";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the instance to update. */
  instanceId: string;
  /**
   * Specify the bandwidth weighting option to boost the associated type of baseline bandwidth, as
   * follows: default This option uses the standard bandwidth configuration for your instance type.
   * vpc-1 This option boosts your networking baseline bandwidth and reduces your EBS baseline
   * bandwidth. ebs-1 This option boosts your EBS baseline bandwidth and reduces your networking
   * baseline bandwidth.
   */
  bandwidthWeighting: BandwidthWeightingVariantXywwzq;
  /**
   * Checks whether you have the required permissions for the operation, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyInstanceNetworkPerformanceOptionsRequestSchema: Schema<ActionModifyInstanceNetworkPerformanceOptionsRequest> =
  s.object<ActionModifyInstanceNetworkPerformanceOptionsRequest>(
    {
      action: s.defaulted(
        s.literal("ModifyInstanceNetworkPerformanceOptions"),
        "ModifyInstanceNetworkPerformanceOptions",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      instanceId: s.string(),
      bandwidthWeighting: bandwidthWeightingVariantXywwzqSchema,
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        instanceId: "InstanceId",
        bandwidthWeighting: "BandwidthWeighting",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
