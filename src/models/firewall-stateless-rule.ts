import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { portRangeSchema, type PortRange } from "./port-range.js";

export type FirewallStatelessRule = {
  /** The ARN of the stateless rule group. */
  ruleGroupArn?: string;
  /** The source IP addresses, in CIDR notation. */
  sources?: string[];
  /** The destination IP addresses, in CIDR notation. */
  destinations?: string[];
  /** The source ports. */
  sourcePorts?: PortRange[];
  /** The destination ports. */
  destinationPorts?: PortRange[];
  /** The protocols. */
  protocols?: number[];
  /** The rule action. The possible values are pass, drop, and forward_to_site. */
  ruleAction?: string;
  /** The rule priority. */
  priority?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const firewallStatelessRuleSchema: Schema<FirewallStatelessRule> = s.object<FirewallStatelessRule>(
  {
    ruleGroupArn: s.optional(s.string()),
    sources: s.optional(s.array(s.string())),
    destinations: s.optional(s.array(s.string())),
    sourcePorts: s.optional(s.array(s.lazy(() => portRangeSchema))),
    destinationPorts: s.optional(s.array(s.lazy(() => portRangeSchema))),
    protocols: s.optional(s.array(s.int())),
    ruleAction: s.optional(s.string()),
    priority: s.optional(s.int()),
    _keysMap: {
      ruleGroupArn: "RuleGroupArn",
      sources: "Sources",
      destinations: "Destinations",
      sourcePorts: "SourcePorts",
      destinationPorts: "DestinationPorts",
      protocols: "Protocols",
      ruleAction: "RuleAction",
      priority: "Priority",
    },
  },
  { additionalProperties: s.json() },
);
