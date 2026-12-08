import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeAwsNetworkPerformanceMetricSubscriptionsRequest = {
  /**
   * The maximum number of results to return with a single call. To retrieve the remaining results,
   * make another call with the returned nextToken value.
   */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /** One or more filters. */
  filters?: Filter[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAwsNetworkPerformanceMetricSubscriptionsRequestSchema: Schema<DescribeAwsNetworkPerformanceMetricSubscriptionsRequest> =
  s.object<DescribeAwsNetworkPerformanceMetricSubscriptionsRequest>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        maxResults: "MaxResults",
        nextToken: "NextToken",
        filters: "Filters",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
