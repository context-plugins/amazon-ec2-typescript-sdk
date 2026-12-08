import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteRouteServerPeerRequest = {
  /** @default "DeleteRouteServerPeer" */
  action?: "DeleteRouteServerPeer";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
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

export const actionDeleteRouteServerPeerRequestSchema: Schema<ActionDeleteRouteServerPeerRequest> =
  s.object<ActionDeleteRouteServerPeerRequest>(
    {
      action: s.defaulted(s.literal("DeleteRouteServerPeer"), "DeleteRouteServerPeer"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      routeServerPeerId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        routeServerPeerId: "RouteServerPeerId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
