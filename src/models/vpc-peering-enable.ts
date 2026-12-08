import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to exclude VPC peering connection resource from account-level encryption
 * enforcement.
 */
export const VpcPeeringEnable = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type VpcPeeringEnable = (typeof VpcPeeringEnable)[keyof typeof VpcPeeringEnable] | (string & {});

export const vpcPeeringEnableSchema: EnumSchema<VpcPeeringEnable> =
  s.enumOf<VpcPeeringEnable>(VpcPeeringEnable);
