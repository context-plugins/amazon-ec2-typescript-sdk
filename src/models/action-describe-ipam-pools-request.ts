import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeIpamPoolsRequest = {
  /** @default "DescribeIpamPools" */
  action?: "DescribeIpamPools";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * One or more filters for the request. For more information about filtering, see Filtering CLI
   * output.
   */
  filters?: Filter[];
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /** The IDs of the IPAM pools you would like information on. */
  ipamPoolIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeIpamPoolsRequestSchema: Schema<ActionDescribeIpamPoolsRequest> =
  s.object<ActionDescribeIpamPoolsRequest>(
    {
      action: s.defaulted(s.literal("DescribeIpamPools"), "DescribeIpamPools"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      ipamPoolIds: s.optional(s.array(s.string())),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        ipamPoolIds: "IpamPoolIds",
      },
    },
    { additionalProperties: s.json() },
  );
