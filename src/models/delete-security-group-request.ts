import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteSecurityGroupRequest = {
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

export const deleteSecurityGroupRequestSchema: Schema<DeleteSecurityGroupRequest> =
  s.object<DeleteSecurityGroupRequest>(
    {
      groupId: s.optional(s.string()),
      groupName: s.optional(s.string()),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        groupId: "GroupId",
        groupName: "GroupName",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
