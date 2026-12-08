import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteSecurityGroupRequest = {
  /** @default "DeleteSecurityGroup" */
  action?: "DeleteSecurityGroup";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The ID of the security group. */
  groupId?: string;
  /**
   * [Default VPC] The name of the security group. You can specify either the security group name or
   * the security group ID. For security groups in a nondefault VPC, you must specify the security
   * group ID.
   */
  groupName?: string;
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteSecurityGroupRequestSchema: Schema<ActionDeleteSecurityGroupRequest> =
  s.object<ActionDeleteSecurityGroupRequest>(
    {
      action: s.defaulted(s.literal("DeleteSecurityGroup"), "DeleteSecurityGroup"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      groupId: s.optional(s.string()),
      groupName: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        groupId: "GroupId",
        groupName: "GroupName",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
