import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userIdGroupPairSchema, type UserIdGroupPair } from "./user-id-group-pair.js";

export type StaleIpPermission = {
  /**
   * If the protocol is TCP or UDP, this is the start of the port range. If the protocol is ICMP or
   * ICMPv6, this is the ICMP type or -1 (all ICMP types).
   */
  fromPort?: number;
  /** The IP protocol name (tcp, udp, icmp, icmpv6) or number (see Protocol Numbers). */
  ipProtocol?: string;
  /** The IP ranges. Not applicable for stale security group rules. */
  ipRanges?: string[];
  /** The prefix list IDs. Not applicable for stale security group rules. */
  prefixListIds?: string[];
  /**
   * If the protocol is TCP or UDP, this is the end of the port range. If the protocol is ICMP or
   * ICMPv6, this is the ICMP code or -1 (all ICMP codes).
   */
  toPort?: number;
  /**
   * The security group pairs. Returns the ID of the referenced security group and VPC, and the ID
   * and status of the VPC peering connection.
   */
  userIdGroupPairs?: UserIdGroupPair[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const staleIpPermissionSchema: Schema<StaleIpPermission> = s.object<StaleIpPermission>(
  {
    fromPort: s.optional(s.int()),
    ipProtocol: s.optional(s.string()),
    ipRanges: s.optional(s.array(s.string())),
    prefixListIds: s.optional(s.array(s.string())),
    toPort: s.optional(s.int()),
    userIdGroupPairs: s.optional(s.array(s.lazy(() => userIdGroupPairSchema))),
    _keysMap: {
      fromPort: "FromPort",
      ipProtocol: "IpProtocol",
      ipRanges: "IpRanges",
      prefixListIds: "PrefixListIds",
      toPort: "ToPort",
      userIdGroupPairs: "UserIdGroupPairs",
    },
  },
  { additionalProperties: s.json() },
);
