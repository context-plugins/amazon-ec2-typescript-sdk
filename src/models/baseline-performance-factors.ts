import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cpuPerformanceFactorSchema, type CpuPerformanceFactor } from "./cpu-performance-factor.js";

export type BaselinePerformanceFactors = {
  cpu?: CpuPerformanceFactor;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const baselinePerformanceFactorsSchema: Schema<BaselinePerformanceFactors> =
  s.object<BaselinePerformanceFactors>(
    {
      cpu: s.optional(s.lazy(() => cpuPerformanceFactorSchema)),
      _keysMap: {
        cpu: "Cpu",
      },
    },
    { additionalProperties: s.json() },
  );
