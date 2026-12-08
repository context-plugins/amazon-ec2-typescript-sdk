import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routeServerPeerSchema, type RouteServerPeer } from "./route-server-peer.js";

export type DeleteRouteServerPeerResult = {
  routeServerPeer?: RouteServerPeer;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRouteServerPeerResultSchema: Schema<DeleteRouteServerPeerResult> =
  s.object<DeleteRouteServerPeerResult>(
    {
      routeServerPeer: s.optional(s.lazy(() => routeServerPeerSchema)),
      _keysMap: {
        routeServerPeer: "RouteServerPeer",
      },
    },
    { additionalProperties: s.json() },
  );
