import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteNetworkInsightsAnalysisResult = {
  /** The ID of the network insights analysis. */
  networkInsightsAnalysisId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteNetworkInsightsAnalysisResultSchema: Schema<DeleteNetworkInsightsAnalysisResult> =
  s.object<DeleteNetworkInsightsAnalysisResult>(
    {
      networkInsightsAnalysisId: s.optional(s.string()),
      _keysMap: {
        networkInsightsAnalysisId: "NetworkInsightsAnalysisId",
      },
    },
    { additionalProperties: s.json() },
  );
