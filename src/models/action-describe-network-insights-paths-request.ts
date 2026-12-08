import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeNetworkInsightsPathsRequest = {
  /** @default "DescribeNetworkInsightsPaths" */
  action?: "DescribeNetworkInsightsPaths";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of the paths. */
  networkInsightsPathIds?: string[];
  /**
   * The filters. The following are the possible values: destination - The ID of the resource.
   * filter-at-source.source-address - The source IPv4 address at the source.
   * filter-at-source.source-port-range - The source port range at the source.
   * filter-at-source.destination-address - The destination IPv4 address at the source.
   * filter-at-source.destination-port-range - The destination port range at the source.
   * filter-at-destination.source-address - The source IPv4 address at the destination.
   * filter-at-destination.source-port-range - The source port range at the destination.
   * filter-at-destination.destina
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

export const actionDescribeNetworkInsightsPathsRequestSchema: Schema<ActionDescribeNetworkInsightsPathsRequest> =
  s.object<ActionDescribeNetworkInsightsPathsRequest>(
    {
      action: s.defaulted(s.literal("DescribeNetworkInsightsPaths"), "DescribeNetworkInsightsPaths"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      networkInsightsPathIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      dryRun: s.optional(s.boolean()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        networkInsightsPathIds: "NetworkInsightsPathIds",
        filters: "Filters",
        maxResults: "MaxResults",
        dryRun: "DryRun",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
