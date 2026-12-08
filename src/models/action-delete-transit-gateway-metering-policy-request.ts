import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteTransitGatewayMeteringPolicyRequest = {
  /** @default "DeleteTransitGatewayMeteringPolicy" */
  action?: "DeleteTransitGatewayMeteringPolicy";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the transit gateway metering policy to delete. */
  transitGatewayMeteringPolicyId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteTransitGatewayMeteringPolicyRequestSchema: Schema<ActionDeleteTransitGatewayMeteringPolicyRequest> =
  s.object<ActionDeleteTransitGatewayMeteringPolicyRequest>(
    {
      action: s.defaulted(
        s.literal("DeleteTransitGatewayMeteringPolicy"),
        "DeleteTransitGatewayMeteringPolicy",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      transitGatewayMeteringPolicyId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        transitGatewayMeteringPolicyId: "TransitGatewayMeteringPolicyId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
