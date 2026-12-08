import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the network insights analysis. */
export const StatusNetworkInsightsAnalysis = {
  Running: "running",
  Succeeded: "succeeded",
  Failed: "failed",
} as const;
export type StatusNetworkInsightsAnalysis =
  | (typeof StatusNetworkInsightsAnalysis)[keyof typeof StatusNetworkInsightsAnalysis]
  | (string & {});

export const statusNetworkInsightsAnalysisSchema: EnumSchema<StatusNetworkInsightsAnalysis> =
  s.enumOf<StatusNetworkInsightsAnalysis>(StatusNetworkInsightsAnalysis);
