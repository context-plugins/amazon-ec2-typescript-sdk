import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionAttachClassicLinkVpcRequest = {
  /** @default "AttachClassicLinkVpc" */
  action?: "AttachClassicLinkVpc";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the EC2-Classic instance. */
  instanceId: string;
  /** The ID of the ClassicLink-enabled VPC. */
  vpcId: string;
  /** The IDs of the security groups. You cannot specify security groups from a different VPC. */
  groups: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAttachClassicLinkVpcRequestSchema: Schema<ActionAttachClassicLinkVpcRequest> =
  s.object<ActionAttachClassicLinkVpcRequest>(
    {
      action: s.defaulted(s.literal("AttachClassicLinkVpc"), "AttachClassicLinkVpc"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      instanceId: s.string(),
      vpcId: s.string(),
      groups: s.array(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        instanceId: "InstanceId",
        vpcId: "VpcId",
        groups: "Groups",
      },
    },
    { additionalProperties: s.json() },
  );
