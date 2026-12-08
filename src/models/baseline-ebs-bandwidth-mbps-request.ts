import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BaselineEbsBandwidthMbpsRequest = {
  /** The minimum baseline bandwidth, in Mbps. To specify no minimum limit, omit this parameter. */
  min?: number;
  /** The maximum baseline bandwidth, in Mbps. To specify no maximum limit, omit this parameter. */
  max?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const baselineEbsBandwidthMbpsRequestSchema: Schema<BaselineEbsBandwidthMbpsRequest> =
  s.object<BaselineEbsBandwidthMbpsRequest>(
    {
      min: s.optional(s.int()),
      max: s.optional(s.int()),
      _keysMap: {
        min: "Min",
        max: "Max",
      },
    },
    { additionalProperties: s.json() },
  );
