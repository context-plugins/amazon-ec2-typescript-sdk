import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The exclusion configuration for VPC Lattice service. */
export const VpcLattice = {
  Enabling: "enabling",
  Enabled: "enabled",
  Disabling: "disabling",
  Disabled: "disabled",
} as const;
export type VpcLattice = (typeof VpcLattice)[keyof typeof VpcLattice] | (string & {});

export const vpcLatticeSchema: EnumSchema<VpcLattice> = s.enumOf<VpcLattice>(VpcLattice);
