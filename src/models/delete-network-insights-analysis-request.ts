import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteNetworkInsightsAnalysisRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the network insights analysis. */
  networkInsightsAnalysisId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteNetworkInsightsAnalysisRequestSchema: Schema<DeleteNetworkInsightsAnalysisRequest> =
  s.object<DeleteNetworkInsightsAnalysisRequest>(
    {
      dryRun: s.optional(s.boolean()),
      networkInsightsAnalysisId: s.string(),
      _keysMap: {
        dryRun: "DryRun",
        networkInsightsAnalysisId: "NetworkInsightsAnalysisId",
      },
    },
    { additionalProperties: s.json() },
  );
