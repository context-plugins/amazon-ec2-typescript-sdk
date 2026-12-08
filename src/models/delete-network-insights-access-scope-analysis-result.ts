import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteNetworkInsightsAccessScopeAnalysisResult = {
  /** The ID of the Network Access Scope analysis. */
  networkInsightsAccessScopeAnalysisId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteNetworkInsightsAccessScopeAnalysisResultSchema: Schema<DeleteNetworkInsightsAccessScopeAnalysisResult> =
  s.object<DeleteNetworkInsightsAccessScopeAnalysisResult>(
    {
      networkInsightsAccessScopeAnalysisId: s.optional(s.string()),
      _keysMap: {
        networkInsightsAccessScopeAnalysisId: "NetworkInsightsAccessScopeAnalysisId",
      },
    },
    { additionalProperties: s.json() },
  );
