import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetVerifiedAccessEndpointPolicyRequest = {
  /** @default "GetVerifiedAccessEndpointPolicy" */
  action?: "GetVerifiedAccessEndpointPolicy";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the Verified Access endpoint. */
  verifiedAccessEndpointId: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetVerifiedAccessEndpointPolicyRequestSchema: Schema<ActionGetVerifiedAccessEndpointPolicyRequest> =
  s.object<ActionGetVerifiedAccessEndpointPolicyRequest>(
    {
      action: s.defaulted(s.literal("GetVerifiedAccessEndpointPolicy"), "GetVerifiedAccessEndpointPolicy"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      verifiedAccessEndpointId: s.string(),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        verifiedAccessEndpointId: "VerifiedAccessEndpointId",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
