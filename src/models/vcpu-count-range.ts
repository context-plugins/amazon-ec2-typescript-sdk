import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VCpuCountRange = {
  /** The minimum number of vCPUs. If the value is 0, there is no minimum limit. */
  min?: number;
  /** The maximum number of vCPUs. If this parameter is not specified, there is no maximum limit. */
  max?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vCpuCountRangeSchema: Schema<VCpuCountRange> = s.object<VCpuCountRange>(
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
