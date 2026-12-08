import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecurityGroupRuleRequest = {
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
  /** The IPv4 CIDR range. To specify a single IPv4 address, use the /32 prefix length. */
  cidrIpv4?: string;
  /** The IPv6 CIDR range. To specify a single IPv6 address, use the /128 prefix length. */
  cidrIpv6?: string;
  /** The ID of the prefix list. */
  prefixListId?: string;
  /** The ID of the security group that is referenced in the security group rule. */
  referencedGroupId?: string;
  /** The description of the security group rule. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityGroupRuleRequestSchema: Schema<SecurityGroupRuleRequest> =
  s.object<SecurityGroupRuleRequest>(
    {
      ipProtocol: s.optional(s.string()),
      fromPort: s.optional(s.int()),
      toPort: s.optional(s.int()),
      cidrIpv4: s.optional(s.string()),
      cidrIpv6: s.optional(s.string()),
      prefixListId: s.optional(s.string()),
      referencedGroupId: s.optional(s.string()),
      description: s.optional(s.string()),
      _keysMap: {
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
