import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action assigned to the Traffic Mirror rule. */
export const RuleActionTrafficMirrorFilterRule = {
  Accept: "accept",
  Reject: "reject",
} as const;
export type RuleActionTrafficMirrorFilterRule =
  | (typeof RuleActionTrafficMirrorFilterRule)[keyof typeof RuleActionTrafficMirrorFilterRule]
  | (string & {});

export const ruleActionTrafficMirrorFilterRuleSchema: EnumSchema<RuleActionTrafficMirrorFilterRule> =
  s.enumOf<RuleActionTrafficMirrorFilterRule>(RuleActionTrafficMirrorFilterRule);
