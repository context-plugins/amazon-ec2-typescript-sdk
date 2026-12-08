import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type GetRouteServerRoutingDatabaseRequest = {
  /** The ID of the route server for which to get the routing database. */
  routeServerId: string;
  /** The token for the next page of results. */
  nextToken?: string;
  /** The maximum number of routing database entries to return in a single response. */
  maxResults?: number;
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Filters to apply to the routing database query. */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRouteServerRoutingDatabaseRequestSchema: Schema<GetRouteServerRoutingDatabaseRequest> =
  s.object<GetRouteServerRoutingDatabaseRequest>(
    {
      routeServerId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      dryRun: s.optional(s.boolean()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        routeServerId: "RouteServerId",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        dryRun: "DryRun",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
