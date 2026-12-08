import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipPermissionSchema, type IpPermission } from "./ip-permission.js";
import { tagSpecificationSchema, type TagSpecification } from "./tag-specification.js";

export type ActionAuthorizeSecurityGroupIngressRequest = {
  /** @default "AuthorizeSecurityGroupIngress" */
  action?: "AuthorizeSecurityGroupIngress";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * The IPv4 address range, in CIDR format. Amazon Web Services canonicalizes IPv4 and IPv6 CIDRs.
   * For example, if you specify 100.68.0.18/18 for the CIDR block, Amazon Web Services
   * canonicalizes the CIDR block to 100.68.0.0/18. Any subsequent DescribeSecurityGroups and
   * DescribeSecurityGroupRules calls will return the canonicalized form of the CIDR block.
   * Additionally, if you attempt to add another rule with the non-canonical form of the CIDR (such
   * as 100.68.0.18/18) and there is already a rule for the canonicalized form of the CIDR block
   * (such as 100.68.0.0/18), the API throws an duplicate rule e
   */
  cidrIp?: string;
  /**
   * If the protocol is TCP or UDP, this is the start of the port range. If the protocol is ICMP,
   * this is the ICMP type or -1 (all ICMP types). To specify multiple rules and descriptions for
   * the rules, use IP permissions instead.
   */
  fromPort?: number;
  /** The ID of the security group. */
  groupId?: string;
  /**
   * [Default VPC] The name of the security group. For security groups for a default VPC you can
   * specify either the ID or the name of the security group. For security groups for a nondefault
   * VPC, you must specify the ID of the security group.
   */
  groupName?: string;
  /** The permissions for the security group rules. */
  ipPermissions?: IpPermission[];
  /**
   * The IP protocol name (tcp, udp, icmp) or number (see Protocol Numbers). To specify all
   * protocols, use -1. To specify icmpv6, use IP permissions instead. If you specify a protocol
   * other than one of the supported values, traffic is allowed on all ports, regardless of any
   * ports that you specify. To specify multiple rules and descriptions for the rules, use IP
   * permissions instead.
   */
  ipProtocol?: string;
  /**
   * [Default VPC] The name of the source security group. The rule grants full ICMP, UDP, and TCP
   * access. To create a rule with a specific protocol and port range, specify a set of IP
   * permissions instead.
   */
  sourceSecurityGroupName?: string;
  /**
   * The Amazon Web Services account ID for the source security group, if the source security group
   * is in a different account. The rule grants full ICMP, UDP, and TCP access. To create a rule
   * with a specific protocol and port range, use IP permissions instead.
   */
  sourceSecurityGroupOwnerId?: string;
  /**
   * If the protocol is TCP or UDP, this is the end of the port range. If the protocol is ICMP, this
   * is the ICMP code or -1 (all ICMP codes). If the start port is -1 (all ICMP types), then the end
   * port must be -1 (all ICMP codes). To specify multiple rules and descriptions for the rules, use
   * IP permissions instead.
   */
  toPort?: number;
  /** The tags applied to the security group rule. */
  tagSpecifications?: TagSpecification[];
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionAuthorizeSecurityGroupIngressRequestSchema: Schema<ActionAuthorizeSecurityGroupIngressRequest> =
  s.object<ActionAuthorizeSecurityGroupIngressRequest>(
    {
      action: s.defaulted(s.literal("AuthorizeSecurityGroupIngress"), "AuthorizeSecurityGroupIngress"),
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
      tagSpecifications: s.optional(s.array(s.lazy(() => tagSpecificationSchema))),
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
        tagSpecifications: "TagSpecifications",
        dryRun: "DryRun",
      },
    },
    { additionalProperties: s.json() },
  );
