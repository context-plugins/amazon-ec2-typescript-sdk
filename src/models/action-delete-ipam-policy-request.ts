import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteIpamPolicyRequest = {
  /** @default "DeleteIpamPolicy" */
  action?: "DeleteIpamPolicy";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the IPAM policy to delete. */
  ipamPolicyId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteIpamPolicyRequestSchema: Schema<ActionDeleteIpamPolicyRequest> =
  s.object<ActionDeleteIpamPolicyRequest>(
    {
      action: s.defaulted(s.literal("DeleteIpamPolicy"), "DeleteIpamPolicy"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamPolicyId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamPolicyId: "IpamPolicyId",
      },
    },
    { additionalProperties: s.json() },
  );
