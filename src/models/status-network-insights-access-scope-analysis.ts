import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status. */
export const StatusNetworkInsightsAccessScopeAnalysis = {
  Running: "running",
  Succeeded: "succeeded",
  Failed: "failed",
} as const;
export type StatusNetworkInsightsAccessScopeAnalysis =
  | (typeof StatusNetworkInsightsAccessScopeAnalysis)[keyof typeof StatusNetworkInsightsAccessScopeAnalysis]
  | (string & {});

export const statusNetworkInsightsAccessScopeAnalysisSchema: EnumSchema<StatusNetworkInsightsAccessScopeAnalysis> =
  s.enumOf<StatusNetworkInsightsAccessScopeAnalysis>(StatusNetworkInsightsAccessScopeAnalysis);
