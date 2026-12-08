import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisassociateTransitGatewayPolicyTableRequest = {
  /** The ID of the disassociated policy table. */
  transitGatewayPolicyTableId: string;
  /** The ID of the transit gateway attachment to disassociate from the policy table. */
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

export const disassociateTransitGatewayPolicyTableRequestSchema: Schema<DisassociateTransitGatewayPolicyTableRequest> =
  s.object<DisassociateTransitGatewayPolicyTableRequest>(
    {
      transitGatewayPolicyTableId: s.string(),
      transitGatewayAttachmentId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        transitGatewayPolicyTableId: "TransitGatewayPolicyTableId",
        transitGatewayAttachmentId: "TransitGatewayAttachmentId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
