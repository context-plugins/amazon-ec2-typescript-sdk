import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipRangeSchema, type IpRange } from "./ip-range.js";
import { ipv6RangeSchema, type Ipv6Range } from "./ipv6-range.js";
import { prefixListIdSchema, type PrefixListId } from "./prefix-list-id.js";
import { userIdGroupPairSchema, type UserIdGroupPair } from "./user-id-group-pair.js";

export type IpPermission = {
  /**
   * The IP protocol name (tcp, udp, icmp, icmpv6) or number (see Protocol Numbers). Use -1 to
   * specify all protocols. When authorizing security group rules, specifying -1 or a protocol
   * number other than tcp, udp, icmp, or icmpv6 allows traffic on all ports, regardless of any port
   * range you specify. For tcp, udp, and icmp, you must specify a port range. For icmpv6, the port
   * range is optional; if you omit the port range, traffic for all types and codes is allowed.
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
  /** The security group and Amazon Web Services account ID pairs. */
  userIdGroupPairs?: UserIdGroupPair[];
  /** The IPv4 address ranges. */
  ipRanges?: IpRange[];
  /** The IPv6 address ranges. */
  ipv6Ranges?: Ipv6Range[];
  /** The prefix list IDs. */
  prefixListIds?: PrefixListId[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipPermissionSchema: Schema<IpPermission> = s.object<IpPermission>(
  {
    ipProtocol: s.optional(s.string()),
    fromPort: s.optional(s.int()),
    toPort: s.optional(s.int()),
    userIdGroupPairs: s.optional(s.array(s.lazy(() => userIdGroupPairSchema))),
    ipRanges: s.optional(s.array(s.lazy(() => ipRangeSchema))),
    ipv6Ranges: s.optional(s.array(s.lazy(() => ipv6RangeSchema))),
    prefixListIds: s.optional(s.array(s.lazy(() => prefixListIdSchema))),
    _keysMap: {
      ipProtocol: "IpProtocol",
      fromPort: "FromPort",
      toPort: "ToPort",
      userIdGroupPairs: "UserIdGroupPairs",
      ipRanges: "IpRanges",
      ipv6Ranges: "Ipv6Ranges",
      prefixListIds: "PrefixListIds",
    },
  },
  { additionalProperties: s.json() },
);
