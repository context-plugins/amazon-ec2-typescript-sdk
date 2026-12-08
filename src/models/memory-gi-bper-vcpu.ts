import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MemoryGiBPerVCpu = {
  /**
   * The minimum amount of memory per vCPU, in GiB. If this parameter is not specified, there is no
   * minimum limit.
   */
  min?: number;
  /**
   * The maximum amount of memory per vCPU, in GiB. If this parameter is not specified, there is no
   * maximum limit.
   */
  max?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memoryGiBPerVCpuSchema: Schema<MemoryGiBPerVCpu> = s.object<MemoryGiBPerVCpu>(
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
