import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of NAT gateway support for the attachment. */
export const NatGatewaySupportVariantNycemj = {
  Enabled: "enabled",
  Disabled: "disabled",
  Enabling: "enabling",
  Disabling: "disabling",
} as const;
export type NatGatewaySupportVariantNycemj =
  | (typeof NatGatewaySupportVariantNycemj)[keyof typeof NatGatewaySupportVariantNycemj]
  | (string & {});

export const natGatewaySupportVariantNycemjSchema: EnumSchema<NatGatewaySupportVariantNycemj> =
  s.enumOf<NatGatewaySupportVariantNycemj>(NatGatewaySupportVariantNycemj);
