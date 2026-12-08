import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stateAmazonElasticComputeCloudTransitGatewayPolicyTableEntryApiSchema,
  type StateAmazonElasticComputeCloudTransitGatewayPolicyTableEntryApi,
} from "./state-amazon-elastic-compute-cloud-transit-gateway-policy-table-entry-api.js";
import {
  transitGatewayPolicyRuleSchema,
  type TransitGatewayPolicyRule,
} from "./transit-gateway-policy-rule.js";

export type TransitGatewayPolicyTableEntry = {
  /** The rule number for the transit gateway policy table entry. */
  policyRuleNumber?: string;
  policyRule?: TransitGatewayPolicyRule;
  /** The ID of the target route table. */
  targetRouteTableId?: string;
  /** The state of the transit gateway policy table entry. */
  state?: StateAmazonElasticComputeCloudTransitGatewayPolicyTableEntryApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transitGatewayPolicyTableEntrySchema: Schema<TransitGatewayPolicyTableEntry> =
  s.object<TransitGatewayPolicyTableEntry>(
    {
      policyRuleNumber: s.optional(s.string()),
      policyRule: s.optional(s.lazy(() => transitGatewayPolicyRuleSchema)),
      targetRouteTableId: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateAmazonElasticComputeCloudTransitGatewayPolicyTableEntryApiSchema)),
      _keysMap: {
        policyRuleNumber: "PolicyRuleNumber",
        policyRule: "PolicyRule",
        targetRouteTableId: "TargetRouteTableId",
        state: "State",
      },
    },
    { additionalProperties: s.json() },
  );
