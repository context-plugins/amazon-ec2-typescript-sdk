import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeIpv6PoolsRequest = {
  /** @default "DescribeIpv6Pools" */
  action?: "DescribeIpv6Pools";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of the IPv6 address pools. */
  poolIds?: string[];
  /** The token for the next page of results. */
  nextToken?: string;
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
  /**
   * One or more filters. tag: - The key/value combination of a tag assigned to the resource. Use
   * the tag key in the filter name and the tag value as the filter value. For example, to find all
   * resources that have a tag with the key Owner and the value TeamA, specify tag:Owner for the
   * filter name and TeamA for the filter value. tag-key - The key of a tag assigned to the
   * resource. Use this filter to find all resources assigned a tag with a specific key, regardless
   * of the tag value.
   */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeIpv6PoolsRequestSchema: Schema<ActionDescribeIpv6PoolsRequest> =
  s.object<ActionDescribeIpv6PoolsRequest>(
    {
      action: s.defaulted(s.literal("DescribeIpv6Pools"), "DescribeIpv6Pools"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      poolIds: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        poolIds: "PoolIds",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        dryRun: "DryRun",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
