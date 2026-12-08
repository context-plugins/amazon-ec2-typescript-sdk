import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { referencedSecurityGroupSchema, type ReferencedSecurityGroup } from "./referenced-security-group.js";
import { tagSchema, type Tag } from "./tag.js";

export type SecurityGroupRule = {
  /** The ID of the security group rule. */
  securityGroupRuleId?: string;
  /** The ID of the security group. */
  groupId?: string;
  /** The ID of the Amazon Web Services account that owns the security group. */
  groupOwnerId?: string;
  /** Indicates whether the security group rule is an outbound rule. */
  isEgress?: boolean;
  /**
   * The IP protocol name (tcp, udp, icmp, icmpv6) or number (see Protocol Numbers). Use -1 to
   * specify all protocols.
   */
  ipProtocol?: string;
  /**
   * If the protocol is TCP or UDP, this is the start of the port range. If the protocol is ICMP or
   * ICMPv6, this is the ICMP type or -1 (all ICMP types).
   */
  fromPort?: number;
  /**
   * If the protocol is TCP or UDP, this is the end of the port range. If the protocol is ICMP or
   * ICMPv6, this is the ICMP code or -1 (all ICMP codes). If the start port is -1 (all ICMP types),
   * then the end port must be -1 (all ICMP codes).
   */
  toPort?: number;
  /** The IPv4 CIDR range. */
  cidrIpv4?: string;
  /** The IPv6 CIDR range. */
  cidrIpv6?: string;
  /** The ID of the prefix list. */
  prefixListId?: string;
  referencedGroupInfo?: ReferencedSecurityGroup;
  /** The security group rule description. */
  description?: string;
  /** The tags applied to the security group rule. */
  tags?: Tag[];
  /** The ARN of the security group rule. */
  securityGroupRuleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityGroupRuleSchema: Schema<SecurityGroupRule> = s.object<SecurityGroupRule>(
  {
    securityGroupRuleId: s.optional(s.string()),
    groupId: s.optional(s.string()),
    groupOwnerId: s.optional(s.string()),
    isEgress: s.optional(s.boolean()),
    ipProtocol: s.optional(s.string()),
    fromPort: s.optional(s.int()),
    toPort: s.optional(s.int()),
    cidrIpv4: s.optional(s.string()),
    cidrIpv6: s.optional(s.string()),
    prefixListId: s.optional(s.string()),
    referencedGroupInfo: s.optional(s.lazy(() => referencedSecurityGroupSchema)),
    description: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    securityGroupRuleArn: s.optional(s.string()),
    _keysMap: {
      securityGroupRuleId: "SecurityGroupRuleId",
      groupId: "GroupId",
      groupOwnerId: "GroupOwnerId",
      isEgress: "IsEgress",
      ipProtocol: "IpProtocol",
      fromPort: "FromPort",
      toPort: "ToPort",
      cidrIpv4: "CidrIpv4",
      cidrIpv6: "CidrIpv6",
      prefixListId: "PrefixListId",
      referencedGroupInfo: "ReferencedGroupInfo",
      description: "Description",
      tags: "Tags",
      securityGroupRuleArn: "SecurityGroupRuleArn",
    },
  },
  { additionalProperties: s.json() },
);
