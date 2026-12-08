import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteTransitGatewayPolicyTableEntryRequest = {
  /** The ID of the transit gateway policy table. */
  transitGatewayPolicyTableId: string;
  /** The rule number of the policy table entry to delete. */
  policyRuleNumber: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTransitGatewayPolicyTableEntryRequestSchema: Schema<DeleteTransitGatewayPolicyTableEntryRequest> =
  s.object<DeleteTransitGatewayPolicyTableEntryRequest>(
    {
      transitGatewayPolicyTableId: s.string(),
      policyRuleNumber: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        transitGatewayPolicyTableId: "TransitGatewayPolicyTableId",
        policyRuleNumber: "PolicyRuleNumber",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
