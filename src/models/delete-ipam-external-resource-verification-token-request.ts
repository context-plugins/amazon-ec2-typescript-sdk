import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteIpamExternalResourceVerificationTokenRequest = {
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The token ID. */
  ipamExternalResourceVerificationTokenId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteIpamExternalResourceVerificationTokenRequestSchema: Schema<DeleteIpamExternalResourceVerificationTokenRequest> =
  s.object<DeleteIpamExternalResourceVerificationTokenRequest>(
    {
      dryRun: s.optional(s.boolean()),
      ipamExternalResourceVerificationTokenId: s.string(),
      _keysMap: {
        dryRun: "DryRun",
        ipamExternalResourceVerificationTokenId: "IpamExternalResourceVerificationTokenId",
      },
    },
    { additionalProperties: s.json() },
  );
