import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeTransitGatewayRouteTablesRequest = {
  /** @default "DescribeTransitGatewayRouteTables" */
  action?: "DescribeTransitGatewayRouteTables";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of the transit gateway route tables. */
  transitGatewayRouteTableIds?: string[];
  /**
   * One or more filters. The possible values are: default-association-route-table - Indicates
   * whether this is the default association route table for the transit gateway (true | false).
   * default-propagation-route-table - Indicates whether this is the default propagation route table
   * for the transit gateway (true | false). state - The state of the route table (available |
   * deleting | deleted | pending). transit-gateway-id - The ID of the transit gateway.
   * transit-gateway-route-table-id - The ID of the transit gateway route table.
   */
  filters?: Filter[];
  /**
   * The maximum number of results to return with a single call. To retrieve the remaining results,
   * make another call with the returned nextToken value.
   */
  maxResults?: number;
  /** The token for the next page of results. */
  nextToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeTransitGatewayRouteTablesRequestSchema: Schema<ActionDescribeTransitGatewayRouteTablesRequest> =
  s.object<ActionDescribeTransitGatewayRouteTablesRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeTransitGatewayRouteTables"),
        "DescribeTransitGatewayRouteTables",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayRouteTableIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayRouteTableIds: "TransitGatewayRouteTableIds",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
