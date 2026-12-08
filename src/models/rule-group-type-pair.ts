import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RuleGroupTypePair = {
  /** The ARN of the rule group. */
  ruleGroupArn?: string;
  /** The rule group type. The possible values are Domain List and Suricata. */
  ruleGroupType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleGroupTypePairSchema: Schema<RuleGroupTypePair> = s.object<RuleGroupTypePair>(
  {
    ruleGroupArn: s.optional(s.string()),
    ruleGroupType: s.optional(s.string()),
    _keysMap: {
      ruleGroupArn: "RuleGroupArn",
      ruleGroupType: "RuleGroupType",
    },
  },
  { additionalProperties: s.json() },
);
