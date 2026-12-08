import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeNetworkInsightsAccessScopeAnalysesRequest = {
  /** @default "DescribeNetworkInsightsAccessScopeAnalyses" */
  action?: "DescribeNetworkInsightsAccessScopeAnalyses";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of the Network Access Scope analyses. */
  networkInsightsAccessScopeAnalysisIds?: string[];
  /** The ID of the Network Access Scope. */
  networkInsightsAccessScopeId?: string;
  /**
   * Filters the results based on the start time. The analysis must have started on or after this
   * time.
   */
  analysisStartTimeBegin?: Date;
  /**
   * Filters the results based on the start time. The analysis must have started on or before this
   * time.
   */
  analysisStartTimeEnd?: Date;
  /** There are no supported filters. */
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

export const actionDescribeNetworkInsightsAccessScopeAnalysesRequestSchema: Schema<ActionDescribeNetworkInsightsAccessScopeAnalysesRequest> =
  s.object<ActionDescribeNetworkInsightsAccessScopeAnalysesRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeNetworkInsightsAccessScopeAnalyses"),
        "DescribeNetworkInsightsAccessScopeAnalyses",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      networkInsightsAccessScopeAnalysisIds: s.optional(s.array(s.string())),
      networkInsightsAccessScopeId: s.optional(s.string()),
      analysisStartTimeBegin: s.optional(s.dateTime()),
      analysisStartTimeEnd: s.optional(s.dateTime()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      dryRun: s.optional(s.boolean()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        networkInsightsAccessScopeAnalysisIds: "NetworkInsightsAccessScopeAnalysisIds",
        networkInsightsAccessScopeId: "NetworkInsightsAccessScopeId",
        analysisStartTimeBegin: "AnalysisStartTimeBegin",
        analysisStartTimeEnd: "AnalysisStartTimeEnd",
        filters: "Filters",
        maxResults: "MaxResults",
        dryRun: "DryRun",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
