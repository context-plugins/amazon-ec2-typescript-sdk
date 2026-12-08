import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routeServerEndpointSchema, type RouteServerEndpoint } from "./route-server-endpoint.js";

export type DeleteRouteServerEndpointResult = {
  routeServerEndpoint?: RouteServerEndpoint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRouteServerEndpointResultSchema: Schema<DeleteRouteServerEndpointResult> =
  s.object<DeleteRouteServerEndpointResult>(
    {
      routeServerEndpoint: s.optional(s.lazy(() => routeServerEndpointSchema)),
      _keysMap: {
        routeServerEndpoint: "RouteServerEndpoint",
      },
    },
    { additionalProperties: s.json() },
  );
