import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to enable or disable NAT gateway support for the attachment. To enable NAT
 * gateway support, the attachment must have at least one NAT gateway rule. You can't modify the NAT
 * configuration while NAT gateway support is enabling or disabling. If you omit this parameter, the
 * current value doesn't change.
 */
export const NatGatewaySupportEnable = {
  Enable: "enable",
  Disable: "disable",
} as const;
export type NatGatewaySupportEnable =
  | (typeof NatGatewaySupportEnable)[keyof typeof NatGatewaySupportEnable]
  | (string & {});

export const natGatewaySupportEnableSchema: EnumSchema<NatGatewaySupportEnable> =
  s.enumOf<NatGatewaySupportEnable>(NatGatewaySupportEnable);
