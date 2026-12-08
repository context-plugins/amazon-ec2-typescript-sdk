import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeCapacityBlocksRequest = {
  /** @default "DescribeCapacityBlocks" */
  action?: "DescribeCapacityBlocks";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of the Capacity Blocks. */
  capacityBlockIds?: string[];
  /** The token to use to retrieve the next page of results. */
  nextToken?: string;
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   */
  maxResults?: number;
  /**
   * One or more filters. capacity-block-id - The ID of the Capacity Block. ultraserver-type - The
   * Capacity Block type. The type can be instances or ultraservers. availability-zone - The
   * Availability Zone of the Capacity Block. start-date - The date and time at which the Capacity
   * Block was started. end-date - The date and time at which the Capacity Block expires. When a
   * Capacity Block expires, all instances in the Capacity Block are terminated. create-date - The
   * date and time at which the Capacity Block was created. state - The state of the Capacity Block
   * (active | expired | unavailable | cancelled
   */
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

export const actionDescribeCapacityBlocksRequestSchema: Schema<ActionDescribeCapacityBlocksRequest> =
  s.object<ActionDescribeCapacityBlocksRequest>(
    {
      action: s.defaulted(s.literal("DescribeCapacityBlocks"), "DescribeCapacityBlocks"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      capacityBlockIds: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        capacityBlockIds: "CapacityBlockIds",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        filters: "Filters",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
