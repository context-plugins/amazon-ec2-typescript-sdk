import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bandwidthWeightingModifyInstanceNetworkPerformanceResultSchema,
  type BandwidthWeightingModifyInstanceNetworkPerformanceResult,
} from "./bandwidth-weighting-modify-instance-network-performance-result.js";

export type ModifyInstanceNetworkPerformanceResult = {
  /** The instance ID that was updated. */
  instanceId?: string;
  /** Contains the updated configuration for bandwidth weighting on the specified instance. */
  bandwidthWeighting?: BandwidthWeightingModifyInstanceNetworkPerformanceResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyInstanceNetworkPerformanceResultSchema: Schema<ModifyInstanceNetworkPerformanceResult> =
  s.object<ModifyInstanceNetworkPerformanceResult>(
    {
      instanceId: s.optional(s.string()),
      bandwidthWeighting: s.optional(
        s.lazy(() => bandwidthWeightingModifyInstanceNetworkPerformanceResultSchema),
      ),
      _keysMap: {
        instanceId: "InstanceId",
        bandwidthWeighting: "BandwidthWeighting",
      },
    },
    { additionalProperties: s.json() },
  );
