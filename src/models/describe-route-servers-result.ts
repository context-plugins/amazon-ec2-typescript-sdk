import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routeServerSchema, type RouteServer } from "./route-server.js";

export type DescribeRouteServersResult = {
  /** Information about the described route servers. */
  routeServers?: RouteServer[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRouteServersResultSchema: Schema<DescribeRouteServersResult> =
  s.object<DescribeRouteServersResult>(
    {
      routeServers: s.optional(s.array(s.lazy(() => routeServerSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        routeServers: "RouteServers",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
