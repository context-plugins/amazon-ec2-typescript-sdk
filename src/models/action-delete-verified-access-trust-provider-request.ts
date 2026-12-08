import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteVerifiedAccessTrustProviderRequest = {
  /** @default "DeleteVerifiedAccessTrustProvider" */
  action?: "DeleteVerifiedAccessTrustProvider";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Verified Access trust provider. */
  verifiedAccessTrustProviderId: string;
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

export const actionDeleteVerifiedAccessTrustProviderRequestSchema: Schema<ActionDeleteVerifiedAccessTrustProviderRequest> =
  s.object<ActionDeleteVerifiedAccessTrustProviderRequest>(
    {
      action: s.defaulted(
        s.literal("DeleteVerifiedAccessTrustProvider"),
        "DeleteVerifiedAccessTrustProvider",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      verifiedAccessTrustProviderId: s.string(),
      dryRun: s.optional(s.boolean()),
      clientToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        verifiedAccessTrustProviderId: "VerifiedAccessTrustProviderId",
        dryRun: "DryRun",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
