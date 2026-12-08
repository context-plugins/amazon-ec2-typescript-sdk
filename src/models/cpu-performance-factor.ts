import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  performanceFactorReferenceSchema,
  type PerformanceFactorReference,
} from "./performance-factor-reference.js";

export type CpuPerformanceFactor = {
  /**
   * Specify an instance family to use as the baseline reference for CPU performance. All instance
   * types that match your specified attributes will be compared against the CPU performance of the
   * referenced instance family, regardless of CPU manufacturer or architecture differences.
   * Currently, only one instance family can be specified in the list.
   */
  references?: PerformanceFactorReference[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cpuPerformanceFactorSchema: Schema<CpuPerformanceFactor> = s.object<CpuPerformanceFactor>(
  {
    references: s.optional(s.array(s.lazy(() => performanceFactorReferenceSchema))),
    _keysMap: {
      references: "References",
    },
  },
  { additionalProperties: s.json() },
);
