import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeRouteTablesRequest = {
  /** @default "DescribeRouteTables" */
  action?: "DescribeRouteTables";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The token returned from a previous paginated request. Pagination continues from the end of the
   * items returned by the previous request.
   */
  nextToken?: string;
  /**
   * The maximum number of items to return for this request. To get the next page of items, make
   * another request with the token returned in the output. For more information, see Pagination.
   */
  maxResults?: number;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The IDs of the route tables. */
  routeTableIds?: string[];
  /**
   * The filters. association.gateway-id - The ID of the gateway involved in the association.
   * association.route-table-association-id - The ID of an association ID for the route table.
   * association.route-table-id - The ID of the route table involved in the association.
   * association.subnet-id - The ID of the subnet involved in the association. association.main -
   * Indicates whether the route table is the main route table for the VPC (true | false). Route
   * tables that do not have an association ID are not returned in the response. owner-id - The ID
   * of the Amazon Web Services account that owns the route tab
   */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeRouteTablesRequestSchema: Schema<ActionDescribeRouteTablesRequest> =
  s.object<ActionDescribeRouteTablesRequest>(
    {
      action: s.defaulted(s.literal("DescribeRouteTables"), "DescribeRouteTables"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      dryRun: s.optional(s.boolean()),
      routeTableIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        dryRun: "DryRun",
        routeTableIds: "RouteTableIds",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
