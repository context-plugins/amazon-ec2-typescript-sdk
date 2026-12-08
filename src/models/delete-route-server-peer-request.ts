import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteRouteServerPeerRequest = {
  /** The ID of the route server peer to delete. */
  routeServerPeerId: string;
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRouteServerPeerRequestSchema: Schema<DeleteRouteServerPeerRequest> =
  s.object<DeleteRouteServerPeerRequest>(
    {
      routeServerPeerId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        routeServerPeerId: "RouteServerPeerId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
