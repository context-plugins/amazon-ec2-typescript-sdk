import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionEnableRouteServerPropagationRequest = {
  /** @default "EnableRouteServerPropagation" */
  action?: "EnableRouteServerPropagation";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the route server for which to enable propagation. */
  routeServerId: string;
  /** The ID of the route table to which route server will propagate routes. */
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

export const actionEnableRouteServerPropagationRequestSchema: Schema<ActionEnableRouteServerPropagationRequest> =
  s.object<ActionEnableRouteServerPropagationRequest>(
    {
      action: s.defaulted(s.literal("EnableRouteServerPropagation"), "EnableRouteServerPropagation"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      routeServerId: s.string(),
      routeTableId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        routeServerId: "RouteServerId",
        routeTableId: "RouteTableId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
