import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether to exclude VPC Lattice traffic from encryption enforcement. */
export const VpcLatticeExclusion = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type VpcLatticeExclusion =
  | (typeof VpcLatticeExclusion)[keyof typeof VpcLatticeExclusion]
  | (string & {});

export const vpcLatticeExclusionSchema: EnumSchema<VpcLatticeExclusion> =
  s.enumOf<VpcLatticeExclusion>(VpcLatticeExclusion);
