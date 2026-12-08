import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRouteServerPropagationsRequest = {
  /** The ID of the route server for which to get propagation information. */
  routeServerId: string;
  /** The ID of the route table for which to get propagation information. */
  routeTableId?: string;
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRouteServerPropagationsRequestSchema: Schema<GetRouteServerPropagationsRequest> =
  s.object<GetRouteServerPropagationsRequest>(
    {
      routeServerId: s.string(),
      routeTableId: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        routeServerId: "RouteServerId",
        routeTableId: "RouteTableId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
