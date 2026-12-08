import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { portRangeSchema, type PortRange } from "./port-range.js";

export type FirewallStatefulRule = {
  /** The ARN of the stateful rule group. */
  ruleGroupArn?: string;
  /** The source IP addresses, in CIDR notation. */
  sources?: string[];
  /** The destination IP addresses, in CIDR notation. */
  destinations?: string[];
  /** The source ports. */
  sourcePorts?: PortRange[];
  /** The destination ports. */
  destinationPorts?: PortRange[];
  /** The protocol. */
  protocol?: string;
  /** The rule action. The possible values are pass, drop, and alert. */
  ruleAction?: string;
  /** The direction. The possible values are FORWARD and ANY. */
  direction?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const firewallStatefulRuleSchema: Schema<FirewallStatefulRule> = s.object<FirewallStatefulRule>(
  {
    ruleGroupArn: s.optional(s.string()),
    sources: s.optional(s.array(s.string())),
    destinations: s.optional(s.array(s.string())),
    sourcePorts: s.optional(s.array(s.lazy(() => portRangeSchema))),
    destinationPorts: s.optional(s.array(s.lazy(() => portRangeSchema))),
    protocol: s.optional(s.string()),
    ruleAction: s.optional(s.string()),
    direction: s.optional(s.string()),
    _keysMap: {
      ruleGroupArn: "RuleGroupArn",
      sources: "Sources",
      destinations: "Destinations",
      sourcePorts: "SourcePorts",
      destinationPorts: "DestinationPorts",
      protocol: "Protocol",
      ruleAction: "RuleAction",
      direction: "Direction",
    },
  },
  { additionalProperties: s.json() },
);
