import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisableRouteServerPropagationRequest = {
  /** The ID of the route server for which to disable propagation. */
  routeServerId: string;
  /** The ID of the route table for which to disable route server propagation. */
  routeTableId: string;
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableRouteServerPropagationRequestSchema: Schema<DisableRouteServerPropagationRequest> =
  s.object<DisableRouteServerPropagationRequest>(
    {
      routeServerId: s.string(),
      routeTableId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        routeServerId: "RouteServerId",
        routeTableId: "RouteTableId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
