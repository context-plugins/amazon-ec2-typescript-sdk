import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetVerifiedAccessGroupPolicyRequest = {
  /** @default "GetVerifiedAccessGroupPolicy" */
  action?: "GetVerifiedAccessGroupPolicy";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Verified Access group. */
  verifiedAccessGroupId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetVerifiedAccessGroupPolicyRequestSchema: Schema<ActionGetVerifiedAccessGroupPolicyRequest> =
  s.object<ActionGetVerifiedAccessGroupPolicyRequest>(
    {
      action: s.defaulted(s.literal("GetVerifiedAccessGroupPolicy"), "GetVerifiedAccessGroupPolicy"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      verifiedAccessGroupId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        verifiedAccessGroupId: "VerifiedAccessGroupId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
