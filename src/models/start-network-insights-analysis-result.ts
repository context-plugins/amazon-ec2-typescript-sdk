import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkInsightsAnalysisSchema, type NetworkInsightsAnalysis } from "./network-insights-analysis.js";

export type StartNetworkInsightsAnalysisResult = {
  networkInsightsAnalysis?: NetworkInsightsAnalysis;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startNetworkInsightsAnalysisResultSchema: Schema<StartNetworkInsightsAnalysisResult> =
  s.object<StartNetworkInsightsAnalysisResult>(
    {
      networkInsightsAnalysis: s.optional(s.lazy(() => networkInsightsAnalysisSchema)),
      _keysMap: {
        networkInsightsAnalysis: "NetworkInsightsAnalysis",
      },
    },
    { additionalProperties: s.json() },
  );
