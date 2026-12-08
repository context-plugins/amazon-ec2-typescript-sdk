import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { portRangeSchema, type PortRange } from "./port-range.js";

export type AnalysisAclRule = {
  /** The IPv4 address range, in CIDR notation. */
  cidr?: string;
  /** Indicates whether the rule is an outbound rule. */
  egress?: boolean;
  portRange?: PortRange;
  /** The protocol. */
  protocol?: string;
  /** Indicates whether to allow or deny traffic that matches the rule. */
  ruleAction?: string;
  /** The rule number. */
  ruleNumber?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const analysisAclRuleSchema: Schema<AnalysisAclRule> = s.object<AnalysisAclRule>(
  {
    cidr: s.optional(s.string()),
    egress: s.optional(s.boolean()),
    portRange: s.optional(s.lazy(() => portRangeSchema)),
    protocol: s.optional(s.string()),
    ruleAction: s.optional(s.string()),
    ruleNumber: s.optional(s.int()),
    _keysMap: {
      cidr: "Cidr",
      egress: "Egress",
      portRange: "PortRange",
      protocol: "Protocol",
      ruleAction: "RuleAction",
      ruleNumber: "RuleNumber",
    },
  },
  { additionalProperties: s.json() },
);
