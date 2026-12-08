import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionAssociateTransitGatewayPolicyTableRequest = {
  /** @default "AssociateTransitGatewayPolicyTable" */
  action?: "AssociateTransitGatewayPolicyTable";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The ID of the transit gateway policy table to associate with the transit gateway attachment.
   */
  transitGatewayPolicyTableId: string;
  /** The ID of the transit gateway attachment to associate with the policy table. */
  transitGatewayAttachmentId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAssociateTransitGatewayPolicyTableRequestSchema: Schema<ActionAssociateTransitGatewayPolicyTableRequest> =
  s.object<ActionAssociateTransitGatewayPolicyTableRequest>(
    {
      action: s.defaulted(
        s.literal("AssociateTransitGatewayPolicyTable"),
        "AssociateTransitGatewayPolicyTable",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayPolicyTableId: s.string(),
      transitGatewayAttachmentId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayPolicyTableId: "TransitGatewayPolicyTableId",
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
