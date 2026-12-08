import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteTransitGatewayMeteringPolicyRequest = {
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

export const deleteTransitGatewayMeteringPolicyRequestSchema: Schema<DeleteTransitGatewayMeteringPolicyRequest> =
  s.object<DeleteTransitGatewayMeteringPolicyRequest>(
    {
      transitGatewayMeteringPolicyId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        transitGatewayMeteringPolicyId: "TransitGatewayMeteringPolicyId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
