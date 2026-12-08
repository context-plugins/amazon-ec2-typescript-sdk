import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routeServerPeerSchema, type RouteServerPeer } from "./route-server-peer.js";

export type CreateRouteServerPeerResult = {
  routeServerPeer?: RouteServerPeer;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRouteServerPeerResultSchema: Schema<CreateRouteServerPeerResult> =
  s.object<CreateRouteServerPeerResult>(
    {
      routeServerPeer: s.optional(s.lazy(() => routeServerPeerSchema)),
      _keysMap: {
        routeServerPeer: "RouteServerPeer",
      },
    },
    { additionalProperties: s.json() },
  );
