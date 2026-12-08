import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeIpamPoolAllocationsRequest = {
  /** @default "DescribeIpamPoolAllocations" */
  action?: "DescribeIpamPoolAllocations";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The IDs of the IPAM pool allocations you want to describe. */
  ipamPoolAllocationIds?: string[];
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeIpamPoolAllocationsRequestSchema: Schema<ActionDescribeIpamPoolAllocationsRequest> =
  s.object<ActionDescribeIpamPoolAllocationsRequest>(
    {
      action: s.defaulted(s.literal("DescribeIpamPoolAllocations"), "DescribeIpamPoolAllocations"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamPoolAllocationIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamPoolAllocationIds: "IpamPoolAllocationIds",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
