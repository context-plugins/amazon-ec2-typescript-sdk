import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDisableIpamPolicyRequest = {
  /** @default "DisableIpamPolicy" */
  action?: "DisableIpamPolicy";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * A check for whether you have the required permissions for the action without actually making
   * the request and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the IPAM policy to disable. */
  ipamPolicyId: string;
  /**
   * The ID of the Amazon Web Services Organizations target for which to disable the IPAM policy.
   * This parameter is required only when IPAM is integrated with Amazon Web Services Organizations.
   * When IPAM is not integrated with Amazon Web Services Organizations, omit this parameter and the
   * policy will be disabled for the current account. A target can be an individual Amazon Web
   * Services account or an entity within an Amazon Web Services Organization to which an IPAM
   * policy can be applied.
   */
  organizationTargetId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDisableIpamPolicyRequestSchema: Schema<ActionDisableIpamPolicyRequest> =
  s.object<ActionDisableIpamPolicyRequest>(
    {
      action: s.defaulted(s.literal("DisableIpamPolicy"), "DisableIpamPolicy"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      ipamPolicyId: s.string(),
      organizationTargetId: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        ipamPolicyId: "IpamPolicyId",
        organizationTargetId: "OrganizationTargetId",
      },
    },
    { additionalProperties: s.json() },
  );
