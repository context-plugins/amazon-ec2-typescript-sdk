import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteIpamExternalResourceVerificationTokenRequest = {
  /** @default "DeleteIpamExternalResourceVerificationToken" */
  action?: "DeleteIpamExternalResourceVerificationToken";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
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

export const actionDeleteIpamExternalResourceVerificationTokenRequestSchema: Schema<ActionDeleteIpamExternalResourceVerificationTokenRequest> =
  s.object<ActionDeleteIpamExternalResourceVerificationTokenRequest>(
    {
      action: s.defaulted(
        s.literal("DeleteIpamExternalResourceVerificationToken"),
        "DeleteIpamExternalResourceVerificationToken",
      ),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamExternalResourceVerificationTokenId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamExternalResourceVerificationTokenId: "IpamExternalResourceVerificationTokenId",
      },
    },
    { additionalProperties: s.json() },
  );
