import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * IPAM is offered in a Free Tier and an Advanced Tier. For more information about the features
 * available in each tier and the costs associated with the tiers, see Amazon VPC pricing > IPAM
 * tab.
 */
export const Tier = {
  Free: "free",
  Advanced: "advanced",
} as const;
export type Tier = (typeof Tier)[keyof typeof Tier] | (string & {});

export const tierSchema: EnumSchema<Tier> = s.enumOf<Tier>(Tier);
