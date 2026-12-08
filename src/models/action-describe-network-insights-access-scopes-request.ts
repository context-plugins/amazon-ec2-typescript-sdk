import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeNetworkInsightsAccessScopesRequest = {
  /** @default "DescribeNetworkInsightsAccessScopes" */
  action?: "DescribeNetworkInsightsAccessScopes";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of the Network Access Scopes. */
  networkInsightsAccessScopeIds?: string[];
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

export const actionDescribeNetworkInsightsAccessScopesRequestSchema: Schema<ActionDescribeNetworkInsightsAccessScopesRequest> =
  s.object<ActionDescribeNetworkInsightsAccessScopesRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeNetworkInsightsAccessScopes"),
        "DescribeNetworkInsightsAccessScopes",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      networkInsightsAccessScopeIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      dryRun: s.optional(s.boolean()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        networkInsightsAccessScopeIds: "NetworkInsightsAccessScopeIds",
        filters: "Filters",
        maxResults: "MaxResults",
        dryRun: "DryRun",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
