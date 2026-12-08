import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribePublicIpv4PoolsRequest = {
  /** The IDs of the address pools. */
  poolIds?: string[];
  /** The token for the next page of results. */
  nextToken?: string;
  /**
   * The maximum number of results to return with a single call. To retrieve the remaining results,
   * make another call with the returned nextToken value.
   */
  maxResults?: number;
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

export const describePublicIpv4PoolsRequestSchema: Schema<DescribePublicIpv4PoolsRequest> =
  s.object<DescribePublicIpv4PoolsRequest>(
    {
      poolIds: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        poolIds: "PoolIds",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
