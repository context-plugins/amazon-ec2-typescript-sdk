import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bandwidthWeightingSchema, type BandwidthWeighting } from "./bandwidth-weighting.js";

export type InstanceNetworkPerformanceOptions = {
  /**
   * When you configure network bandwidth weighting, you can boost your baseline bandwidth for
   * either networking or EBS by up to 25%. The total available baseline bandwidth for your instance
   * remains the same. The default option uses the standard bandwidth configuration for your
   * instance type.
   */
  bandwidthWeighting?: BandwidthWeighting;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceNetworkPerformanceOptionsSchema: Schema<InstanceNetworkPerformanceOptions> =
  s.object<InstanceNetworkPerformanceOptions>(
    {
      bandwidthWeighting: s.optional(s.lazy(() => bandwidthWeightingSchema)),
      _keysMap: {
        bandwidthWeighting: "BandwidthWeighting",
      },
    },
    { additionalProperties: s.json() },
  );
