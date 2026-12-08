import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { icmpTypeCodeSchema, type IcmpTypeCode } from "./icmp-type-code.js";
import { portRangeSchema, type PortRange } from "./port-range.js";
import { ruleActionSchema, type RuleAction } from "./rule-action.js";

export type ActionReplaceNetworkAclEntryRequest = {
  /** @default "ReplaceNetworkAclEntry" */
  action?: "ReplaceNetworkAclEntry";
  /** @default "2016-11-15" */
  version?: "2016-11-15";
  /**
   * Checks whether you have the required permissions for the action, without actually making the
   * request, and provides an error response. If you have the required permissions, the error
   * response is DryRunOperation. Otherwise, it is UnauthorizedOperation.
   */
  dryRun?: boolean;
  /** The ID of the ACL. */
  networkAclId: string;
  /** The rule number of the entry to replace. */
  ruleNumber: number;
  /**
   * The protocol number. A value of "-1" means all protocols. If you specify "-1" or a protocol
   * number other than "6" (TCP), "17" (UDP), or "1" (ICMP), traffic on all ports is allowed,
   * regardless of any ports or ICMP types or codes that you specify. If you specify protocol "58"
   * (ICMPv6) and specify an IPv4 CIDR block, traffic for all ICMP types and codes allowed,
   * regardless of any that you specify. If you specify protocol "58" (ICMPv6) and specify an IPv6
   * CIDR block, you must specify an ICMP type and code.
   */
  protocol: string;
  /** Indicates whether to allow or deny the traffic that matches the rule. */
  ruleAction: RuleAction;
  /**
   * Indicates whether to replace the egress rule. Default: If no value is specified, we replace the
   * ingress rule.
   */
  egress: boolean;
  /** The IPv4 network range to allow or deny, in CIDR notation (for example 172.16.0.0/24). */
  cidrBlock?: string;
  /**
   * The IPv6 network range to allow or deny, in CIDR notation (for example
   * 2001:bd8:1234:1a00::/64).
   */
  ipv6CidrBlock?: string;
  icmpTypeCode?: IcmpTypeCode;
  portRange?: PortRange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionReplaceNetworkAclEntryRequestSchema: Schema<ActionReplaceNetworkAclEntryRequest> =
  s.object<ActionReplaceNetworkAclEntryRequest>(
    {
      action: s.defaulted(s.literal("ReplaceNetworkAclEntry"), "ReplaceNetworkAclEntry"),
      version: s.defaulted(s.literal("2016-11-15"), "2016-11-15"),
      dryRun: s.optional(s.boolean()),
      networkAclId: s.string(),
      ruleNumber: s.int(),
      protocol: s.string(),
      ruleAction: ruleActionSchema,
      egress: s.boolean(),
      cidrBlock: s.optional(s.string()),
      ipv6CidrBlock: s.optional(s.string()),
      icmpTypeCode: s.optional(s.lazy(() => icmpTypeCodeSchema)),
      portRange: s.optional(s.lazy(() => portRangeSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        dryRun: "DryRun",
        networkAclId: "NetworkAclId",
        ruleNumber: "RuleNumber",
        protocol: "Protocol",
        ruleAction: "RuleAction",
        egress: "Egress",
        cidrBlock: "CidrBlock",
        ipv6CidrBlock: "Ipv6CidrBlock",
        icmpTypeCode: "IcmpTypeCode",
        portRange: "PortRange",
      },
    },
    { additionalProperties: s.json() },
  );
