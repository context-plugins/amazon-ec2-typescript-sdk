import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteVerifiedAccessEndpointRequest = {
  /** The ID of the Verified Access endpoint. */
  verifiedAccessEndpointId: string;
  /**
   * A unique, case-sensitive token that you provide to ensure idempotency of your modification
   * request. For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteVerifiedAccessEndpointRequestSchema: Schema<DeleteVerifiedAccessEndpointRequest> =
  s.object<DeleteVerifiedAccessEndpointRequest>(
    {
      verifiedAccessEndpointId: s.string(),
      clientToken: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        verifiedAccessEndpointId: "VerifiedAccessEndpointId",
        clientToken: "ClientToken",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
