import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of Network Access Scope Analysis. */
export const AnalysisStatus = {
  Running: "running",
  Succeeded: "succeeded",
  Failed: "failed",
} as const;
export type AnalysisStatus = (typeof AnalysisStatus)[keyof typeof AnalysisStatus] | (string & {});

export const analysisStatusSchema: EnumSchema<AnalysisStatus> = s.enumOf<AnalysisStatus>(AnalysisStatus);
