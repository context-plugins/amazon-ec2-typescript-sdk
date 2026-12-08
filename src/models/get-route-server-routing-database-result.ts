import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routeServerRouteSchema, type RouteServerRoute } from "./route-server-route.js";

export type GetRouteServerRoutingDatabaseResult = {
  /** Indicates whether routes are being persisted in the routing database. */
  areRoutesPersisted?: boolean;
  /** The collection of routes in the route server's routing database. */
  routes?: RouteServerRoute[];
  /**
   * The token to use to retrieve the next page of results. This value is null when there are no
   * more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRouteServerRoutingDatabaseResultSchema: Schema<GetRouteServerRoutingDatabaseResult> =
  s.object<GetRouteServerRoutingDatabaseResult>(
    {
      areRoutesPersisted: s.optional(s.boolean()),
      routes: s.optional(s.array(s.lazy(() => routeServerRouteSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        areRoutesPersisted: "AreRoutesPersisted",
        routes: "Routes",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
