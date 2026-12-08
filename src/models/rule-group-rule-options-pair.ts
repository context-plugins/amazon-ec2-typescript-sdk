import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleOptionSchema, type RuleOption } from "./rule-option.js";

export type RuleGroupRuleOptionsPair = {
  /** The ARN of the rule group. */
  ruleGroupArn?: string;
  /** The rule options. */
  ruleOptions?: RuleOption[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleGroupRuleOptionsPairSchema: Schema<RuleGroupRuleOptionsPair> =
  s.object<RuleGroupRuleOptionsPair>(
    {
      ruleGroupArn: s.optional(s.string()),
      ruleOptions: s.optional(s.array(s.lazy(() => ruleOptionSchema))),
      _keysMap: {
        ruleGroupArn: "RuleGroupArn",
        ruleOptions: "RuleOptions",
      },
    },
    { additionalProperties: s.json() },
  );
