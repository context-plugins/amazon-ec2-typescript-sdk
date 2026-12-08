import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routeServerPropagationSchema, type RouteServerPropagation } from "./route-server-propagation.js";

export type GetRouteServerPropagationsResult = {
  /** Information about the route propagations for the specified route server. */
  routeServerPropagations?: RouteServerPropagation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRouteServerPropagationsResultSchema: Schema<GetRouteServerPropagationsResult> =
  s.object<GetRouteServerPropagationsResult>(
    {
      routeServerPropagations: s.optional(s.array(s.lazy(() => routeServerPropagationSchema))),
      _keysMap: {
        routeServerPropagations: "RouteServerPropagations",
      },
    },
    { additionalProperties: s.json() },
  );
