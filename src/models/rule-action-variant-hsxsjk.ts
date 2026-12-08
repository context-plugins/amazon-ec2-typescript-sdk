import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action to assign to the rule. */
export const RuleActionVariantHsxsjk = {
  Accept: "accept",
  Reject: "reject",
} as const;
export type RuleActionVariantHsxsjk =
  | (typeof RuleActionVariantHsxsjk)[keyof typeof RuleActionVariantHsxsjk]
  | (string & {});

export const ruleActionVariantHsxsjkSchema: EnumSchema<RuleActionVariantHsxsjk> =
  s.enumOf<RuleActionVariantHsxsjk>(RuleActionVariantHsxsjk);
