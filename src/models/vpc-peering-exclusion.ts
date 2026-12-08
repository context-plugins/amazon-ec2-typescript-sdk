import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether to exclude VPC peering connection traffic from encryption enforcement. */
export const VpcPeeringExclusion = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type VpcPeeringExclusion =
  | (typeof VpcPeeringExclusion)[keyof typeof VpcPeeringExclusion]
  | (string & {});

export const vpcPeeringExclusionSchema: EnumSchema<VpcPeeringExclusion> =
  s.enumOf<VpcPeeringExclusion>(VpcPeeringExclusion);
