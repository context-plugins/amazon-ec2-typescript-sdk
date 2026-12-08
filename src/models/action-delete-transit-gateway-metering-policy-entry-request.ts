import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteTransitGatewayMeteringPolicyEntryRequest = {
  /** @default "DeleteTransitGatewayMeteringPolicyEntry" */
  action?: "DeleteTransitGatewayMeteringPolicyEntry";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the transit gateway metering policy containing the entry to delete. */
  transitGatewayMeteringPolicyId: string;
  /** The rule number of the metering policy entry to delete. */
  policyRuleNumber: number;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteTransitGatewayMeteringPolicyEntryRequestSchema: Schema<ActionDeleteTransitGatewayMeteringPolicyEntryRequest> =
  s.object<ActionDeleteTransitGatewayMeteringPolicyEntryRequest>(
    {
      action: s.defaulted(
        s.literal("DeleteTransitGatewayMeteringPolicyEntry"),
        "DeleteTransitGatewayMeteringPolicyEntry",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayMeteringPolicyId: s.string(),
      policyRuleNumber: s.int(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayMeteringPolicyId: "TransitGatewayMeteringPolicyId",
        policyRuleNumber: "PolicyRuleNumber",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
