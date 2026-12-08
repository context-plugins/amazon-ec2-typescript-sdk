import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether to allow or deny the traffic that matches the rule. */
export const RuleAction = {
  Allow: "allow",
  Deny: "deny",
} as const;
export type RuleAction = (typeof RuleAction)[keyof typeof RuleAction] | (string & {});

export const ruleActionSchema: EnumSchema<RuleAction> = s.enumOf<RuleAction>(RuleAction);
