import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Ipv6Range = {
  /**
   * A description for the security group rule that references this IPv6 address range. Constraints:
   * Up to 255 characters in length. Allowed characters are a-z, A-Z, 0-9, spaces, and
   * ._-:/()#,@[]+=&;{}!$*
   */
  description?: string;
  /**
   * The IPv6 address range. You can either specify a CIDR block or a source security group, not
   * both. To specify a single IPv6 address, use the /128 prefix length. Amazon Web Services
   * canonicalizes IPv4 and IPv6 CIDRs. For example, if you specify 100.68.0.18/18 for the CIDR
   * block, Amazon Web Services canonicalizes the CIDR block to 100.68.0.0/18. Any subsequent
   * DescribeSecurityGroups and DescribeSecurityGroupRules calls will return the canonicalized form
   * of the CIDR block. Additionally, if you attempt to add another rule with the non-canonical form
   * of the CIDR (such as 100.68.0.18/18) and there is
   */
  cidrIpv6?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipv6RangeSchema: Schema<Ipv6Range> = s.object<Ipv6Range>(
  {
    description: s.optional(s.string()),
    cidrIpv6: s.optional(s.string()),
    _keysMap: {
      description: "Description",
      cidrIpv6: "CidrIpv6",
    },
  },
  { additionalProperties: s.json() },
);
