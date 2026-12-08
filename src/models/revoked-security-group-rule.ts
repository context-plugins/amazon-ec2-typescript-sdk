import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RevokedSecurityGroupRule = {
  /** A security group rule ID. */
  securityGroupRuleId?: string;
  /** A security group ID. */
  groupId?: string;
  /** Defines if a security group rule is an outbound rule. */
  isEgress?: boolean;
  /** The security group rule's protocol. */
  ipProtocol?: string;
  /** The 'from' port number of the security group rule. */
  fromPort?: number;
  /** The 'to' port number of the security group rule. */
  toPort?: number;
  /** The IPv4 CIDR of the traffic source. */
  cidrIpv4?: string;
  /** The IPv6 CIDR of the traffic source. */
  cidrIpv6?: string;
  /** The ID of a prefix list that's the traffic source. */
  prefixListId?: string;
  /** The ID of a referenced security group. */
  referencedGroupId?: string;
  /** A description of the revoked security group rule. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const revokedSecurityGroupRuleSchema: Schema<RevokedSecurityGroupRule> =
  s.object<RevokedSecurityGroupRule>(
    {
      securityGroupRuleId: s.optional(s.string()),
      groupId: s.optional(s.string()),
      isEgress: s.optional(s.boolean()),
      ipProtocol: s.optional(s.string()),
      fromPort: s.optional(s.int()),
      toPort: s.optional(s.int()),
      cidrIpv4: s.optional(s.string()),
      cidrIpv6: s.optional(s.string()),
      prefixListId: s.optional(s.string()),
      referencedGroupId: s.optional(s.string()),
      description: s.optional(s.string()),
      _keysMap: {
        securityGroupRuleId: "SecurityGroupRuleId",
        groupId: "GroupId",
        isEgress: "IsEgress",
        ipProtocol: "IpProtocol",
        fromPort: "FromPort",
        toPort: "ToPort",
        cidrIpv4: "CidrIpv4",
        cidrIpv6: "CidrIpv6",
        prefixListId: "PrefixListId",
        referencedGroupId: "ReferencedGroupId",
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
