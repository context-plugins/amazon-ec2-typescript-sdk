import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeNetworkInsightsAnalysesRequest = {
  /** The ID of the network insights analyses. You must specify either analysis IDs or a path ID. */
  networkInsightsAnalysisIds?: string[];
  /** The ID of the path. You must specify either a path ID or analysis IDs. */
  networkInsightsPathId?: string;
  /** The time when the network insights analyses started. */
  analysisStartTime?: Date;
  /** The time when the network insights analyses ended. */
  analysisEndTime?: Date;
  /**
   * The filters. The following are the possible values: path-found - A Boolean value that indicates
   * whether a feasible path is found. status - The status of the analysis (running | succeeded |
   * failed).
   */
  filters?: Filter[];
  /**
   * The maximum number of results to return with a single call. To retrieve the remaining results,
   * make another call with the returned nextToken value.
   */
  maxResults?: number;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The token for the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeNetworkInsightsAnalysesRequestSchema: Schema<DescribeNetworkInsightsAnalysesRequest> =
  s.object<DescribeNetworkInsightsAnalysesRequest>(
    {
      networkInsightsAnalysisIds: s.optional(s.array(s.string())),
      networkInsightsPathId: s.optional(s.string()),
      analysisStartTime: s.optional(s.dateTime()),
      analysisEndTime: s.optional(s.dateTime()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      dryRun: s.optional(s.boolean()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        networkInsightsAnalysisIds: "NetworkInsightsAnalysisIds",
        networkInsightsPathId: "NetworkInsightsPathId",
        analysisStartTime: "AnalysisStartTime",
        analysisEndTime: "AnalysisEndTime",
        filters: "Filters",
        maxResults: "MaxResults",
        dryRun: "DryRun",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
