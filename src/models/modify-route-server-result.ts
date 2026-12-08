import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routeServerSchema, type RouteServer } from "./route-server.js";

export type ModifyRouteServerResult = {
  routeServer?: RouteServer;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyRouteServerResultSchema: Schema<ModifyRouteServerResult> =
  s.object<ModifyRouteServerResult>(
    {
      routeServer: s.optional(s.lazy(() => routeServerSchema)),
      _keysMap: {
        routeServer: "RouteServer",
      },
    },
    { additionalProperties: s.json() },
  );
