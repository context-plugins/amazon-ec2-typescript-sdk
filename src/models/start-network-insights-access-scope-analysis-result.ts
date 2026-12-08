import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkInsightsAccessScopeAnalysisSchema,
  type NetworkInsightsAccessScopeAnalysis,
} from "./network-insights-access-scope-analysis.js";

export type StartNetworkInsightsAccessScopeAnalysisResult = {
  networkInsightsAccessScopeAnalysis?: NetworkInsightsAccessScopeAnalysis;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startNetworkInsightsAccessScopeAnalysisResultSchema: Schema<StartNetworkInsightsAccessScopeAnalysisResult> =
  s.object<StartNetworkInsightsAccessScopeAnalysisResult>(
    {
      networkInsightsAccessScopeAnalysis: s.optional(s.lazy(() => networkInsightsAccessScopeAnalysisSchema)),
      _keysMap: {
        networkInsightsAccessScopeAnalysis: "NetworkInsightsAccessScopeAnalysis",
      },
    },
    { additionalProperties: s.json() },
  );
