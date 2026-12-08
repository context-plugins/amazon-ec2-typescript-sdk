import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteTransitGatewayPolicyTableRequest = {
  /** @default "DeleteTransitGatewayPolicyTable" */
  action?: "DeleteTransitGatewayPolicyTable";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The transit gateway policy table to delete. */
  transitGatewayPolicyTableId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteTransitGatewayPolicyTableRequestSchema: Schema<ActionDeleteTransitGatewayPolicyTableRequest> =
  s.object<ActionDeleteTransitGatewayPolicyTableRequest>(
    {
      action: s.defaulted(s.literal("DeleteTransitGatewayPolicyTable"), "DeleteTransitGatewayPolicyTable"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayPolicyTableId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayPolicyTableId: "TransitGatewayPolicyTableId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
