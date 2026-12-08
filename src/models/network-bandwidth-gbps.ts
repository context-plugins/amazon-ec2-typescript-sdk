import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NetworkBandwidthGbps = {
  /**
   * The minimum amount of network bandwidth, in Gbps. If this parameter is not specified, there is
   * no minimum limit.
   */
  min?: number;
  /**
   * The maximum amount of network bandwidth, in Gbps. If this parameter is not specified, there is
   * no maximum limit.
   */
  max?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkBandwidthGbpsSchema: Schema<NetworkBandwidthGbps> = s.object<NetworkBandwidthGbps>(
  {
    min: s.optional(s.float64()),
    max: s.optional(s.float64()),
    _keysMap: {
      min: "Min",
      max: "Max",
    },
  },
  { additionalProperties: s.json() },
);
