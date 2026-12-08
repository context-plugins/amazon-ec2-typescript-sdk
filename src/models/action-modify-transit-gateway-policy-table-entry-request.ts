import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transitGatewayRequestPolicyRuleSchema,
  type TransitGatewayRequestPolicyRule,
} from "./transit-gateway-request-policy-rule.js";

export type ActionModifyTransitGatewayPolicyTableEntryRequest = {
  /** @default "ModifyTransitGatewayPolicyTableEntry" */
  action?: "ModifyTransitGatewayPolicyTableEntry";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the transit gateway policy table. */
  transitGatewayPolicyTableId: string;
  /** The rule number of the policy table entry to modify. */
  policyRuleNumber: string;
  policyRule?: TransitGatewayRequestPolicyRule;
  /** The ID of the transit gateway route table to use for traffic matching this rule. */
  targetRouteTableId?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionModifyTransitGatewayPolicyTableEntryRequestSchema: Schema<ActionModifyTransitGatewayPolicyTableEntryRequest> =
  s.object<ActionModifyTransitGatewayPolicyTableEntryRequest>(
    {
      action: s.defaulted(
        s.literal("ModifyTransitGatewayPolicyTableEntry"),
        "ModifyTransitGatewayPolicyTableEntry",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayPolicyTableId: s.string(),
      policyRuleNumber: s.string(),
      policyRule: s.optional(s.lazy(() => transitGatewayRequestPolicyRuleSchema)),
      targetRouteTableId: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayPolicyTableId: "TransitGatewayPolicyTableId",
        policyRuleNumber: "PolicyRuleNumber",
        policyRule: "PolicyRule",
        targetRouteTableId: "TargetRouteTableId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
