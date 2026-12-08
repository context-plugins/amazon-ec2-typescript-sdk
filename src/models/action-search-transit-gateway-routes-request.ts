import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionSearchTransitGatewayRoutesRequest = {
  /** @default "SearchTransitGatewayRoutes" */
  action?: "SearchTransitGatewayRoutes";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the transit gateway route table. */
  transitGatewayRouteTableId: string;
  /**
   * One or more filters. The possible values are: attachment.transit-gateway-attachment-id- The id
   * of the transit gateway attachment. attachment.resource-id - The resource id of the transit
   * gateway attachment. attachment.resource-type - The attachment resource type. Valid values are
   * vpc | vpn | direct-connect-gateway | peering | connect. prefix-list-id - The ID of the prefix
   * list. route-search.exact-match - The exact match of the specified filter.
   * route-search.longest-prefix-match - The longest prefix that matches the route.
   * route-search.subnet-of-match - The routes with a subnet that match the sp
   */
  filters: Filter[];
  /** The maximum number of routes to return. If a value is not provided, the default is 1000. */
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

export const actionSearchTransitGatewayRoutesRequestSchema: Schema<ActionSearchTransitGatewayRoutesRequest> =
  s.object<ActionSearchTransitGatewayRoutesRequest>(
    {
      action: s.defaulted(s.literal("SearchTransitGatewayRoutes"), "SearchTransitGatewayRoutes"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayRouteTableId: s.string(),
      filters: s.array(s.lazy(() => filterSchema)),
      maxResults: s.optional(s.int()),
      dryRun: s.optional(s.boolean()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayRouteTableId: "TransitGatewayRouteTableId",
        filters: "Filters",
        maxResults: "MaxResults",
        dryRun: "DryRun",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
