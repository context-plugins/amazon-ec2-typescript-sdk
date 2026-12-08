import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type ActionDescribeRouteServersRequest = {
  /** @default "DescribeRouteServers" */
  action?: "DescribeRouteServers";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of the route servers to describe. */
  routeServerIds?: string[];
  /** The token for the next page of results. */
  nextToken?: string;
  /** The maximum number of results to return with a single call. */
  maxResults?: number;
  /** One or more filters to apply to the describe request. */
  filters?: Filter[];
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeRouteServersRequestSchema: Schema<ActionDescribeRouteServersRequest> =
  s.object<ActionDescribeRouteServersRequest>(
    {
      action: s.defaulted(s.literal("DescribeRouteServers"), "DescribeRouteServers"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      routeServerIds: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        routeServerIds: "RouteServerIds",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        filters: "Filters",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
