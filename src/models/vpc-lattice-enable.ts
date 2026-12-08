import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether to exclude VPC Lattice service from account-level encryption enforcement. */
export const VpcLatticeEnable = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type VpcLatticeEnable = (typeof VpcLatticeEnable)[keyof typeof VpcLatticeEnable] | (string & {});

export const vpcLatticeEnableSchema: EnumSchema<VpcLatticeEnable> =
  s.enumOf<VpcLatticeEnable>(VpcLatticeEnable);
