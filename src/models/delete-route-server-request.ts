import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteRouteServerRequest = {
  /** The ID of the route server to delete. */
  routeServerId: string;
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRouteServerRequestSchema: Schema<DeleteRouteServerRequest> =
  s.object<DeleteRouteServerRequest>(
    {
      routeServerId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        routeServerId: "RouteServerId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
