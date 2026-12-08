import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteTransitGatewayPolicyTableEntryRequest = {
  /** @default "DeleteTransitGatewayPolicyTableEntry" */
  action?: "DeleteTransitGatewayPolicyTableEntry";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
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

export const actionDeleteTransitGatewayPolicyTableEntryRequestSchema: Schema<ActionDeleteTransitGatewayPolicyTableEntryRequest> =
  s.object<ActionDeleteTransitGatewayPolicyTableEntryRequest>(
    {
      action: s.defaulted(
        s.literal("DeleteTransitGatewayPolicyTableEntry"),
        "DeleteTransitGatewayPolicyTableEntry",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayPolicyTableId: s.string(),
      policyRuleNumber: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayPolicyTableId: "TransitGatewayPolicyTableId",
        policyRuleNumber: "PolicyRuleNumber",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
