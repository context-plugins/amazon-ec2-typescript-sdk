import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteEgressOnlyInternetGatewayRequest = {
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the egress-only internet gateway. */
  egressOnlyInternetGatewayId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteEgressOnlyInternetGatewayRequestSchema: Schema<DeleteEgressOnlyInternetGatewayRequest> =
  s.object<DeleteEgressOnlyInternetGatewayRequest>(
    {
      dryRun: s.optional(s.boolean()),
      egressOnlyInternetGatewayId: s.string(),
      _keysMap: {
        dryRun: "DryRun",
        egressOnlyInternetGatewayId: "EgressOnlyInternetGatewayId",
      },
    },
    { additionalProperties: s.json() },
  );
