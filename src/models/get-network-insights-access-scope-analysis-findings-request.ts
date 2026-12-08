import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetNetworkInsightsAccessScopeAnalysisFindingsRequest = {
  /** The ID of the Network Access Scope analysis. */
  networkInsightsAccessScopeAnalysisId: string;
  /**
   * The maximum number of results to return with a single call. To retrieve the remaining results,
   * make another call with the returned nextToken value.
   */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getNetworkInsightsAccessScopeAnalysisFindingsRequestSchema: Schema<GetNetworkInsightsAccessScopeAnalysisFindingsRequest> =
  s.object<GetNetworkInsightsAccessScopeAnalysisFindingsRequest>(
    {
      networkInsightsAccessScopeAnalysisId: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        networkInsightsAccessScopeAnalysisId: "NetworkInsightsAccessScopeAnalysisId",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
