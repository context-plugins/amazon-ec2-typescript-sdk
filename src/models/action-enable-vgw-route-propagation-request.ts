import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionEnableVgwRoutePropagationRequest = {
  /** @default "EnableVgwRoutePropagation" */
  action?: "EnableVgwRoutePropagation";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The ID of the virtual private gateway that is attached to a VPC. The virtual private gateway
   * must be attached to the same VPC that the routing tables are associated with.
   */
  gatewayId: string;
  /**
   * The ID of the route table. The routing table must be associated with the same VPC that the
   * virtual private gateway is attached to.
   */
  routeTableId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionEnableVgwRoutePropagationRequestSchema: Schema<ActionEnableVgwRoutePropagationRequest> =
  s.object<ActionEnableVgwRoutePropagationRequest>(
    {
      action: s.defaulted(s.literal("EnableVgwRoutePropagation"), "EnableVgwRoutePropagation"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      gatewayId: s.string(),
      routeTableId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        gatewayId: "GatewayId",
        routeTableId: "RouteTableId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
