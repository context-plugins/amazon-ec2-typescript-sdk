import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipPermissionSchema, type IpPermission } from "./ip-permission.js";

export type ActionRevokeSecurityGroupIngressRequest = {
  /** @default "RevokeSecurityGroupIngress" */
  action?: "RevokeSecurityGroupIngress";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The CIDR IP address range. You can't specify this parameter when specifying a source security
   * group.
   */
  cidrIp?: string;
  /**
   * If the protocol is TCP or UDP, this is the start of the port range. If the protocol is ICMP,
   * this is the ICMP type or -1 (all ICMP types).
   */
  fromPort?: number;
  /** The ID of the security group. */
  groupId?: string;
  /**
   * [Default VPC] The name of the security group. You must specify either the security group ID or
   * the security group name in the request. For security groups in a nondefault VPC, you must
   * specify the security group ID.
   */
  groupName?: string;
  /**
   * The sets of IP permissions. You can't specify a source security group and a CIDR IP address
   * range in the same set of permissions.
   */
  ipPermissions?: IpPermission[];
  /**
   * The IP protocol name (tcp, udp, icmp) or number (see Protocol Numbers). Use -1 to specify all.
   */
  ipProtocol?: string;
  /**
   * [Default VPC] The name of the source security group. You can't specify this parameter in
   * combination with the following parameters: the CIDR IP address range, the start of the port
   * range, the IP protocol, and the end of the port range. The source security group must be in the
   * same VPC. To revoke a specific rule for an IP protocol and port range, use a set of IP
   * permissions instead.
   */
  sourceSecurityGroupName?: string;
  /** Not supported. */
  sourceSecurityGroupOwnerId?: string;
  /**
   * If the protocol is TCP or UDP, this is the end of the port range. If the protocol is ICMP, this
   * is the ICMP code or -1 (all ICMP codes).
   */
  toPort?: number;
  /** The IDs of the security group rules. */
  securityGroupRuleIds?: string[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionRevokeSecurityGroupIngressRequestSchema: Schema<ActionRevokeSecurityGroupIngressRequest> =
  s.object<ActionRevokeSecurityGroupIngressRequest>(
    {
      action: s.defaulted(s.literal("RevokeSecurityGroupIngress"), "RevokeSecurityGroupIngress"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      cidrIp: s.optional(s.string()),
      fromPort: s.optional(s.int()),
      groupId: s.optional(s.string()),
      groupName: s.optional(s.string()),
      ipPermissions: s.optional(s.array(s.lazy(() => ipPermissionSchema))),
      ipProtocol: s.optional(s.string()),
      sourceSecurityGroupName: s.optional(s.string()),
      sourceSecurityGroupOwnerId: s.optional(s.string()),
      toPort: s.optional(s.int()),
      securityGroupRuleIds: s.optional(s.array(s.string())),
      dryRun: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        cidrIp: "CidrIp",
        fromPort: "FromPort",
        groupId: "GroupId",
        groupName: "GroupName",
        ipPermissions: "IpPermissions",
        ipProtocol: "IpProtocol",
        sourceSecurityGroupName: "SourceSecurityGroupName",
        sourceSecurityGroupOwnerId: "SourceSecurityGroupOwnerId",
        toPort: "ToPort",
        securityGroupRuleIds: "SecurityGroupRuleIds",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
