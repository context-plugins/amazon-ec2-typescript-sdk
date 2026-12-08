import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteTransitGatewayRequest = {
  /** @default "DeleteTransitGateway" */
  action?: "DeleteTransitGateway";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the transit gateway. */
  transitGatewayId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteTransitGatewayRequestSchema: Schema<ActionDeleteTransitGatewayRequest> =
  s.object<ActionDeleteTransitGatewayRequest>(
    {
      action: s.defaulted(s.literal("DeleteTransitGateway"), "DeleteTransitGateway"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayId: "TransitGatewayId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
