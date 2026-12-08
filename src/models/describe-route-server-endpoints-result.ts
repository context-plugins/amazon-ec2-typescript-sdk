import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routeServerEndpointSchema, type RouteServerEndpoint } from "./route-server-endpoint.js";

export type DescribeRouteServerEndpointsResult = {
  /** Information about the described route server endpoints. */
  routeServerEndpoints?: RouteServerEndpoint[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRouteServerEndpointsResultSchema: Schema<DescribeRouteServerEndpointsResult> =
  s.object<DescribeRouteServerEndpointsResult>(
    {
      routeServerEndpoints: s.optional(s.array(s.lazy(() => routeServerEndpointSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        routeServerEndpoints: "RouteServerEndpoints",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
