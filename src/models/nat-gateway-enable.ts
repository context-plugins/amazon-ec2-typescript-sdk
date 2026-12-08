import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether to exclude NAT gateway resource from account-level encryption enforcement. */
export const NatGatewayEnable = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type NatGatewayEnable = (typeof NatGatewayEnable)[keyof typeof NatGatewayEnable] | (string & {});

export const natGatewayEnableSchema: EnumSchema<NatGatewayEnable> =
  s.enumOf<NatGatewayEnable>(NatGatewayEnable);
