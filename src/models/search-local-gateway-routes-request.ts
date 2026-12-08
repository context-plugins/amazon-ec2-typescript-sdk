import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type SearchLocalGatewayRoutesRequest = {
  /** The ID of the local gateway route table. */
  localGatewayRouteTableId: string;
  /**
   * One or more filters. prefix-list-id - The ID of the prefix list. route-search.exact-match - The
   * exact match of the specified filter. route-search.longest-prefix-match - The longest prefix
   * that matches the route. route-search.subnet-of-match - The routes with a subnet that match the
   * specified CIDR filter. route-search.supernet-of-match - The routes with a CIDR that encompass
   * the CIDR filter. For example, if you have 10.0.1.0/29 and 10.0.1.0/31 routes in your route
   * table and you specify supernet-of-match as 10.0.1.0/30, then the result returns 10.0.1.0/29.
   * state - The state of the route. type -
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

export const searchLocalGatewayRoutesRequestSchema: Schema<SearchLocalGatewayRoutesRequest> =
  s.object<SearchLocalGatewayRoutesRequest>(
    {
      localGatewayRouteTableId: s.string(),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        localGatewayRouteTableId: "LocalGatewayRouteTableId",
        filters: "Filters",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
