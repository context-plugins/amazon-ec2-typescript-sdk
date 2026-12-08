import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipPermissionSchema, type IpPermission } from "./ip-permission.js";

export type ActionRevokeSecurityGroupEgressRequest = {
  /** @default "RevokeSecurityGroupEgress" */
  action?: "RevokeSecurityGroupEgress";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /** The IDs of the security group rules. */
  securityGroupRuleIds?: string[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the security group. */
  groupId: string;
  /** Not supported. Use a set of IP permissions to specify a destination security group. */
  sourceSecurityGroupName?: string;
  /** Not supported. Use a set of IP permissions to specify a destination security group. */
  sourceSecurityGroupOwnerId?: string;
  /** Not supported. Use a set of IP permissions to specify the protocol name or number. */
  ipProtocol?: string;
  /** Not supported. Use a set of IP permissions to specify the port. */
  fromPort?: number;
  /** Not supported. Use a set of IP permissions to specify the port. */
  toPort?: number;
  /** Not supported. Use a set of IP permissions to specify the CIDR. */
  cidrIp?: string;
  /**
   * The sets of IP permissions. You can't specify a destination security group and a CIDR IP
   * address range in the same set of permissions.
   */
  ipPermissions?: IpPermission[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionRevokeSecurityGroupEgressRequestSchema: Schema<ActionRevokeSecurityGroupEgressRequest> =
  s.object<ActionRevokeSecurityGroupEgressRequest>(
    {
      action: s.defaulted(s.literal("RevokeSecurityGroupEgress"), "RevokeSecurityGroupEgress"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      securityGroupRuleIds: s.optional(s.array(s.string())),
      dryRun: s.optional(s.boolean()),
      groupId: s.string(),
      sourceSecurityGroupName: s.optional(s.string()),
      sourceSecurityGroupOwnerId: s.optional(s.string()),
      ipProtocol: s.optional(s.string()),
      fromPort: s.optional(s.int()),
      toPort: s.optional(s.int()),
      cidrIp: s.optional(s.string()),
      ipPermissions: s.optional(s.array(s.lazy(() => ipPermissionSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        securityGroupRuleIds: "SecurityGroupRuleIds",
        dryRun: "DryRun",
        groupId: "GroupId",
        sourceSecurityGroupName: "SourceSecurityGroupName",
        sourceSecurityGroupOwnerId: "SourceSecurityGroupOwnerId",
        ipProtocol: "IpProtocol",
        fromPort: "FromPort",
        toPort: "ToPort",
        cidrIp: "CidrIp",
        ipPermissions: "IpPermissions",
      },
    },
    { additionalProperties: s.json() },
  );
