import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of CIDR selection rule. Valid values include include for selecting CIDRs that match the
 * conditions, and exclude for excluding CIDRs that match the conditions.
 */
export const RuleType = {
  StaticCidr: "static-cidr",
  IpamResourceCidr: "ipam-resource-cidr",
  IpamPoolCidr: "ipam-pool-cidr",
} as const;
export type RuleType = (typeof RuleType)[keyof typeof RuleType] | (string & {});

export const ruleTypeSchema: EnumSchema<RuleType> = s.enumOf<RuleType>(RuleType);
