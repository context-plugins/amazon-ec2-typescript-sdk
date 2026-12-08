import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteVerifiedAccessInstanceRequest = {
  /** The ID of the Verified Access instance. */
  verifiedAccessInstanceId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /**
   * A unique, case-sensitive token that you provide to ensure idempotency of your modification
   * request. For more information, see Ensuring idempotency.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteVerifiedAccessInstanceRequestSchema: Schema<DeleteVerifiedAccessInstanceRequest> =
  s.object<DeleteVerifiedAccessInstanceRequest>(
    {
      verifiedAccessInstanceId: s.string(),
      dryRun: s.optional(s.boolean()),
      clientToken: s.optional(s.string()),
      _keysMap: {
        verifiedAccessInstanceId: "VerifiedAccessInstanceId",
        dryRun: "DryRun",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
