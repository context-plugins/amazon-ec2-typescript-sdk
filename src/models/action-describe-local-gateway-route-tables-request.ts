import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeLocalGatewayRouteTablesRequest = {
  /** @default "DescribeLocalGatewayRouteTables" */
  action?: "DescribeLocalGatewayRouteTables";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of the local gateway route tables. */
  localGatewayRouteTableIds?: string[];
  /**
   * One or more filters. local-gateway-id - The ID of a local gateway.
   * local-gateway-route-table-arn - The Amazon Resource Name (ARN) of the local gateway route
   * table. local-gateway-route-table-id - The ID of a local gateway route table. outpost-arn - The
   * Amazon Resource Name (ARN) of the Outpost. owner-id - The ID of the Amazon Web Services account
   * that owns the local gateway route table. state - The state of the local gateway route table.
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

export const actionDescribeLocalGatewayRouteTablesRequestSchema: Schema<ActionDescribeLocalGatewayRouteTablesRequest> =
  s.object<ActionDescribeLocalGatewayRouteTablesRequest>(
    {
      action: s.defaulted(s.literal("DescribeLocalGatewayRouteTables"), "DescribeLocalGatewayRouteTables"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      localGatewayRouteTableIds: s.optional(s.array(s.string())),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        localGatewayRouteTableIds: "LocalGatewayRouteTableIds",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
