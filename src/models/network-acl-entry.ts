import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { icmpTypeCodeSchema, type IcmpTypeCode } from "./icmp-type-code.js";
import { portRangeSchema, type PortRange } from "./port-range.js";
import { ruleActionSchema, type RuleAction } from "./rule-action.js";

export type NetworkAclEntry = {
  /** The IPv4 network range to allow or deny, in CIDR notation. */
  cidrBlock?: string;
  /** Indicates whether the rule is an egress rule (applied to traffic leaving the subnet). */
  egress?: boolean;
  icmpTypeCode?: IcmpTypeCode;
  /** The IPv6 network range to allow or deny, in CIDR notation. */
  ipv6CidrBlock?: string;
  portRange?: PortRange;
  /** The protocol number. A value of "-1" means all protocols. */
  protocol?: string;
  /** Indicates whether to allow or deny the traffic that matches the rule. */
  ruleAction?: RuleAction;
  /** The rule number for the entry. ACL entries are processed in ascending order by rule number. */
  ruleNumber?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkAclEntrySchema: Schema<NetworkAclEntry> = s.object<NetworkAclEntry>(
  {
    cidrBlock: s.optional(s.string()),
    egress: s.optional(s.boolean()),
    icmpTypeCode: s.optional(s.lazy(() => icmpTypeCodeSchema)),
    ipv6CidrBlock: s.optional(s.string()),
    portRange: s.optional(s.lazy(() => portRangeSchema)),
    protocol: s.optional(s.string()),
    ruleAction: s.optional(s.lazy(() => ruleActionSchema)),
    ruleNumber: s.optional(s.int()),
    _keysMap: {
      cidrBlock: "CidrBlock",
      egress: "Egress",
      icmpTypeCode: "IcmpTypeCode",
      ipv6CidrBlock: "Ipv6CidrBlock",
      portRange: "PortRange",
      protocol: "Protocol",
      ruleAction: "RuleAction",
      ruleNumber: "RuleNumber",
    },
  },
  { additionalProperties: s.json() },
);
