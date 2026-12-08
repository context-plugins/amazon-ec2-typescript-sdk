import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteTransitGatewayRouteTableRequest = {
  /** @default "DeleteTransitGatewayRouteTable" */
  action?: "DeleteTransitGatewayRouteTable";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the transit gateway route table. */
  transitGatewayRouteTableId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteTransitGatewayRouteTableRequestSchema: Schema<ActionDeleteTransitGatewayRouteTableRequest> =
  s.object<ActionDeleteTransitGatewayRouteTableRequest>(
    {
      action: s.defaulted(s.literal("DeleteTransitGatewayRouteTable"), "DeleteTransitGatewayRouteTable"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayRouteTableId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayRouteTableId: "TransitGatewayRouteTableId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
